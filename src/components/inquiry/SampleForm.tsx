"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { REQUEST_KINDS, requestLabel, sampleSchema, type InquirySummary, type SampleValues } from "@/lib/quote-schema";
import { waLink } from "@/lib/whatsapp";
import { Field, countryOptions, fieldCls } from "./form-ui";
import { Turnstile } from "./Turnstile";

/** Request samples / catalogue / spec sheet (brief §11). */
export function SampleForm({ siteKey, kind = "samples", products = "" }: { siteKey?: string; kind?: SampleValues["kind"]; products?: string }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SampleValues>({ resolver: zodResolver(sampleSchema), defaultValues: { kind, name: "", company: "", email: "", country: "", products, website: "" } });

  const onSubmit = async (v: SampleValues) => {
    setServerError("");
    if (siteKey && !token) return setServerError("Please complete the spam check below and try again.");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set("data", JSON.stringify(v));
      fd.set("turnstile", token);
      const res = await fetch("/api/samples", { method: "POST", body: fd });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string };
      if (!res.ok || !j.ok || !j.ref) {
        setServerError(j.error ?? "Something went wrong. Please try again or message us on WhatsApp.");
        setResetKey((k) => k + 1);
        return;
      }
      const summary: InquirySummary = { ref: j.ref, kind: v.kind, name: v.name, company: v.company, country: v.country, products: v.products || undefined };
      try {
        sessionStorage.setItem("gt-last-inquiry", JSON.stringify(summary));
      } catch {
        /* ignore */
      }
      router.push(`/thank-you?ref=${encodeURIComponent(j.ref)}`);
    } catch {
      setServerError("Network error. Please check your connection and try again, or message us on WhatsApp.");
      setResetKey((k) => k + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label={requestLabel[kind]} className="space-y-5">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="s-website">Website</label>
        <input id="s-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <Field id="s-kind" label="I would like">
        <select id="s-kind" className={fieldCls} {...register("kind")}>
          {REQUEST_KINDS.map((k) => (
            <option key={k} value={k}>
              {requestLabel[k]}
            </option>
          ))}
        </select>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="s-name" label="Full name" required error={errors.name?.message}>
          <input id="s-name" autoComplete="name" className={fieldCls} aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field id="s-company" label="Company name" required error={errors.company?.message}>
          <input id="s-company" autoComplete="organization" className={fieldCls} aria-invalid={!!errors.company} {...register("company")} />
        </Field>
        <Field id="s-email" label="Email" required error={errors.email?.message}>
          <input id="s-email" type="email" autoComplete="email" className={fieldCls} aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field id="s-country" label="Country" required error={errors.country?.message}>
          <select id="s-country" autoComplete="country-name" className={fieldCls} aria-invalid={!!errors.country} {...register("country")}>
            <option value="">Select your country</option>
            {countryOptions.map((c) => (
              <option key={c.code} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="s-products" label="Products" hint="Which products or divisions are you interested in?" error={errors.products?.message}>
        <textarea id="s-products" rows={3} className={fieldCls} {...register("products")} />
      </Field>
      <Turnstile siteKey={siteKey} onToken={setToken} resetKey={resetKey} />
      {serverError && (
        <div role="alert" className="rounded-lg border border-[#b3261e]/40 bg-[#fdecea] p-4 text-sm text-[#7a1c14]">
          <p>{serverError}</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-semibold underline">
            <MessageCircle size={16} aria-hidden /> Message us on WhatsApp instead
          </a>
        </div>
      )}
      <button type="submit" disabled={busy} className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy-deep hover:bg-gold-soft disabled:opacity-60">
        {busy ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
