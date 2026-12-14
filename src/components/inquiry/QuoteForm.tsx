"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dynamic from "next/dynamic";
import { MessageCircle, Paperclip, X } from "lucide-react";
import { ATTACHMENT_EXT, BUYER_TYPES, DIVISIONS, MAX_ATTACHMENT_MB, SHIPPING_TERMS, UNITS, quoteSchema, type InquirySummary, type QuoteValues } from "@/lib/quote-schema";
import { divisionLabel, formatProducts, unitFor, useInquiry } from "@/lib/inquiry-store";
import { useInquiryItems } from "@/lib/use-inquiry-items";
import { waLink } from "@/lib/whatsapp";
import { Field, countryCodeByName, countryOptions, fieldCls } from "./form-ui";
import { Turnstile } from "./Turnstile";

const PhoneField = dynamic(() => import("./PhoneField"), {
  ssr: false,
  loading: () => <input id="q-phone" disabled placeholder="+92 300 1234567" className={fieldCls} aria-label="WhatsApp / phone (loading)" />,
});

export type QuoteInitial = Partial<Pick<QuoteValues, "name" | "email" | "products" | "divisions" | "message" | "quantity" | "unit" | "privateLabel">>;

export function QuoteForm({ siteKey, initial = {}, useInquiryList = true }: { siteKey?: string; initial?: QuoteInitial; useInquiryList?: boolean }) {
  const router = useRouter();
  const clearList = useInquiry((s) => s.clear);
  const { items, hydrated } = useInquiryItems();
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [cc, setCc] = useState<string | undefined>();
  const filled = useRef(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors, dirtyFields },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: initial.name ?? "",
      company: "",
      email: initial.email ?? "",
      phone: "",
      country: "",
      buyerType: "",
      divisions: initial.divisions ?? [],
      products: initial.products ?? "",
      quantity: initial.quantity ?? "",
      unit: initial.unit ?? "pcs",
      privateLabel: initial.privateLabel ?? "",
      shippingTerm: "",
      port: "",
      message: initial.message ?? "",
      website: "",
    },
  });

  // Prefill from the Inquiry List once localStorage has been read (only if the buyer hasn't typed products yet).
  useEffect(() => {
    if (!useInquiryList || !hydrated || filled.current || !items.length || initial.products) return;
    filled.current = true;
    if (!dirtyFields.products) setValue("products", formatProducts(items));
    const divs = [...new Set(items.map((i) => divisionLabel[i.division]))] as QuoteValues["divisions"];
    if (!getValues("divisions").length) setValue("divisions", divs);
    const unit = unitFor(items[0].division);
    if (!getValues("quantity")) {
      setValue("quantity", String(items.filter((i) => unitFor(i.division) === unit).reduce((n, i) => n + i.qty, 0)));
      setValue("unit", unit);
    }
  }, [hydrated, items, useInquiryList, initial.products, dirtyFields.products, setValue, getValues]);

  const pickFile = (f: File | undefined) => {
    setFileError("");
    if (!f) return setFile(null);
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (f.size > MAX_ATTACHMENT_MB * 1024 * 1024) return setFileError(`File is larger than ${MAX_ATTACHMENT_MB} MB.`);
    if (!ATTACHMENT_EXT.includes(ext)) return setFileError("Unsupported file type. Use PDF, image, Office file or ZIP.");
    setFile(f);
  };

  const onSubmit = async (v: QuoteValues) => {
    setServerError("");
    if (siteKey && !token) return setServerError("Please complete the spam check below and try again.");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set("data", JSON.stringify(v));
      fd.set("turnstile", token);
      if (file) fd.set("attachment", file);
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string; fields?: Record<string, string[]> };
      if (!res.ok || !j.ok || !j.ref) {
        setServerError(j.error ?? "Something went wrong. Please try again or message us on WhatsApp.");
        for (const [field, messages] of Object.entries(j.fields ?? {})) setError(field as keyof QuoteValues, { message: messages[0] });
        setResetKey((k) => k + 1);
        return;
      }
      const summary: InquirySummary = {
        ref: j.ref,
        kind: "quote",
        name: v.name,
        company: v.company,
        country: v.country,
        divisions: v.divisions,
        products: v.products || undefined,
        quantity: `${v.quantity} ${v.unit}`,
        ...(items.length ? { fromList: items.length } : {}),
      };
      try {
        sessionStorage.setItem("gt-last-inquiry", JSON.stringify(summary));
      } catch {
        /* storage blocked: thank-you page falls back to a generic WhatsApp message */
      }
      router.push(`/thank-you?ref=${encodeURIComponent(j.ref)}`);
      if (items.length) clearList();
    } catch {
      setServerError("Network error. Please check your connection and try again, or message us on WhatsApp.");
      setResetKey((k) => k + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Get a quote" className="space-y-8">
      {/* Honeypot — hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <fieldset className="space-y-5">
        <legend className="mb-1 font-display text-xl font-bold">About you</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="q-name" label="Full name" required error={errors.name?.message}>
            <input id="q-name" autoComplete="name" className={fieldCls} aria-invalid={!!errors.name} {...register("name")} />
          </Field>
          <Field id="q-company" label="Company name" required error={errors.company?.message}>
            <input id="q-company" autoComplete="organization" className={fieldCls} aria-invalid={!!errors.company} {...register("company")} />
          </Field>
          <Field id="q-email" label="Email" required error={errors.email?.message}>
            <input id="q-email" type="email" autoComplete="email" className={fieldCls} aria-invalid={!!errors.email} {...register("email")} />
          </Field>
          <Field id="q-phone" label="WhatsApp / phone" required error={errors.phone?.message} hint="Include the country code">
            <Controller
              control={control}
              name="phone"
              render={({ field }) => (
                <PhoneField value={field.value} onChange={field.onChange} onBlur={field.onBlur} country={cc} invalid={!!errors.phone} />
              )}
            />
          </Field>
          <Field id="q-country" label="Country" required error={errors.country?.message}>
            <select
              id="q-country"
              autoComplete="country-name"
              className={fieldCls}
              aria-invalid={!!errors.country}
              {...register("country", { onChange: (e) => setCc(countryCodeByName(e.target.value)) })}
            >
              <option value="">Select your country</option>
              {countryOptions.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="q-buyer" label="Buyer type">
            <select id="q-buyer" className={fieldCls} {...register("buyerType")}>
              <option value="">Select (optional)</option>
              {BUYER_TYPES.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-1 font-display text-xl font-bold">What you need</legend>
        <div>
          <p className="mb-1.5 text-sm font-semibold text-navy">
            Product division<span className="text-[#b3261e]"> *</span>
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Product division">
            <Controller
              control={control}
              name="divisions"
              render={({ field }) => (
                <>
                  {DIVISIONS.map((d) => {
                    const on = field.value.includes(d);
                    return (
                      <label key={d} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? "border-navy bg-navy text-cream" : "border-black/25 bg-white text-ink hover:border-navy"}`}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => field.onChange(on ? field.value.filter((x) => x !== d) : [...field.value, d])} />
                        {d}
                      </label>
                    );
                  })}
                </>
              )}
            />
          </div>
          {errors.divisions && (
            <p role="alert" className="mt-1 text-xs font-medium text-[#b3261e]">
              {errors.divisions.message}
            </p>
          )}
        </div>

        <Field id="q-products" label="Products" hint="Filled in from your inquiry list or product page — edit freely" error={errors.products?.message}>
          <textarea id="q-products" rows={4} className={fieldCls} {...register("products")} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-[1fr_1fr_1fr]">
          <Field id="q-qty" label="Quantity" required error={errors.quantity?.message}>
            <input id="q-qty" inputMode="decimal" className={fieldCls} aria-invalid={!!errors.quantity} {...register("quantity")} />
          </Field>
          <Field id="q-unit" label="Unit" required error={errors.unit?.message}>
            <select id="q-unit" className={fieldCls} {...register("unit")}>
              {UNITS.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </Field>
          <Field id="q-pl" label="Private label needed?">
            <select id="q-pl" className={fieldCls} {...register("privateLabel")}>
              <option value="">Not sure yet</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </Field>
          <Field id="q-ship" label="Shipping term">
            <select id="q-ship" className={fieldCls} {...register("shippingTerm")}>
              <option value="">Select (optional)</option>
              {SHIPPING_TERMS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field id="q-port" label="Destination port">
              <input id="q-port" className={fieldCls} placeholder="e.g. Hamburg" {...register("port")} />
            </Field>
          </div>
        </div>

        <Field id="q-msg" label="Message" error={errors.message?.message}>
          <textarea id="q-msg" rows={4} className={fieldCls} placeholder="Specifications, colours, packaging, timeline…" {...register("message")} />
        </Field>

        <div>
          <p className="mb-1.5 text-sm font-semibold text-navy">Attachment</p>
          {file ? (
            <div className="flex items-center justify-between rounded-lg border border-black/25 bg-white px-4 py-3 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <Paperclip size={16} aria-hidden className="shrink-0" />
                <span className="truncate">{file.name}</span>
              </span>
              <button type="button" onClick={() => pickFile(undefined)} aria-label="Remove attachment" className="rounded-full p-1 hover:bg-black/5">
                <X size={16} aria-hidden />
              </button>
            </div>
          ) : (
            <input id="q-file" aria-label="Attachment" type="file" accept={ATTACHMENT_EXT.map((e) => `.${e}`).join(",")} onChange={(e) => pickFile(e.target.files?.[0])} className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-cream hover:file:bg-navy-deep" />
          )}
          <p className="mt-1 text-xs text-ink/70">Logo, artwork or spec files · max {MAX_ATTACHMENT_MB} MB. Larger files: email them to info@globaltajar.com.</p>
          {fileError && (
            <p role="alert" className="mt-1 text-xs font-medium text-[#b3261e]">
              {fileError}
            </p>
          )}
        </div>
      </fieldset>

      <Turnstile siteKey={siteKey} onToken={setToken} resetKey={resetKey} />

      {serverError && (
        <div role="alert" className="rounded-lg border border-[#b3261e]/40 bg-[#fdecea] p-4 text-sm text-[#7a1c14]">
          <p>{serverError}</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-semibold underline">
            <MessageCircle size={16} aria-hidden /> Message us on WhatsApp instead
          </a>
        </div>
      )}

      <div>
        <button type="submit" disabled={busy} className="w-full rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy-deep transition-colors hover:bg-gold-soft disabled:opacity-60 sm:w-auto">
          {busy ? "Sending…" : "Send quote request"}
        </button>
        <p className="mt-3 text-xs text-ink/70">We reply within 24 hours. Your details are used only to answer this request — see our privacy policy.</p>
      </div>
    </form>
  );
}
