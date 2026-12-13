"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  division: z.enum(["Leather Goods", "Premium Rice", "Pink Himalayan Salt"], { message: "Choose a division" }),
  quantity: z.string().min(1, "Tell us the quantity you need"),
  message: z.string().optional(),
});
type Values = z.infer<typeof schema>;

const field =
  "w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none";

export default function QuickQuoteForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  // Hand the details to the full quote form (/contact), which collects company, phone and sends the email.
  const onSubmit = (v: Values) => {
    const div = v.division === "Leather Goods" ? "leather" : v.division === "Premium Rice" ? "rice" : "salt";
    const q = new URLSearchParams({ name: v.name, email: v.email, division: div, message: `Quantity: ${v.quantity}${v.message ? `\n${v.message}` : ""}` });
    router.push(`/contact?${q.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-[14px] border border-white/15 bg-white/5 p-6 backdrop-blur md:p-8" aria-label="Quick quote request">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cta-name" className="sr-only">Your name</label>
              <input id="cta-name" placeholder="Your name" autoComplete="name" className={field} {...register("name")} aria-invalid={!!errors.name} />
              {errors.name && <p className="mt-1 text-xs text-[#ffb4b4]">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="cta-email" className="sr-only">Email</label>
              <input id="cta-email" type="email" placeholder="Business email" autoComplete="email" className={field} {...register("email")} aria-invalid={!!errors.email} />
              {errors.email && <p className="mt-1 text-xs text-[#ffb4b4]">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="cta-division" className="sr-only">Division</label>
              <select id="cta-division" defaultValue="" className={field} {...register("division")} aria-invalid={!!errors.division}>
                <option value="" disabled className="text-ink">Division</option>
                {["Leather Goods", "Premium Rice", "Pink Himalayan Salt"].map((d) => (
                  <option key={d} value={d} className="text-ink">{d}</option>
                ))}
              </select>
              {errors.division && <p className="mt-1 text-xs text-[#ffb4b4]">{errors.division.message}</p>}
            </div>
            <div>
              <label htmlFor="cta-qty" className="sr-only">Quantity</label>
              <input id="cta-qty" placeholder="Quantity (e.g. 5 MT, 500 pcs)" className={field} {...register("quantity")} aria-invalid={!!errors.quantity} />
              {errors.quantity && <p className="mt-1 text-xs text-[#ffb4b4]">{errors.quantity.message}</p>}
            </div>
          </div>
          <label htmlFor="cta-msg" className="sr-only">Message</label>
          <textarea id="cta-msg" rows={3} placeholder="Products, destination port, private label needs…" className={`${field} mt-4`} {...register("message")} />
          <button type="submit" className="mt-4 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-soft">
            Get a Free Quote
          </button>
          <p className="mt-3 text-center text-xs text-cream/60" aria-live="polite">
            {isSubmitSuccessful ? "Taking you to the quote form…" : "Next step: company and phone, then we reply within 24 hours."}
          </p>
        </form>
  );
}
