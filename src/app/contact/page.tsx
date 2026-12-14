import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteForm } from "@/components/inquiry/QuoteForm";
import { SampleForm } from "@/components/inquiry/SampleForm";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { site } from "@/data/site";
import { DIVISIONS, REQUEST_KINDS, requestLabel, type SampleValues } from "@/lib/quote-schema";
import { divisionFromParam, resolveProduct } from "@/lib/resolve-product";

export const metadata: Metadata = {
  title: "Contact & Get a Quote",
  description: "Request a quote, samples or a catalogue from Global Tajar. Leather goods, premium rice and Pink Himalayan salt — we reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.slice(0, 500);

// TODO(client-address): add the Google Map embed (brief §10) once the real office address is provided.
export default async function ContactPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const siteKey = process.env.TURNSTILE_SITE_KEY;
  const request = REQUEST_KINDS.find((k) => k === one(sp.request)) as SampleValues["kind"] | undefined;
  const product = one(sp.product) ? await resolveProduct(one(sp.product)!) : null;
  const divisionParam = divisionFromParam(one(sp.division));
  const divisions = [...new Set([product?.division, divisionParam].filter((d): d is (typeof DIVISIONS)[number] => !!d))];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-6 md:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1 className="mt-6 font-display text-4xl font-bold md:text-5xl">{request ? requestLabel[request] : "Get a Quote"}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        {request
          ? "Tell us who you are and what you need — our team will send it within 24 hours."
          : "Tell us what you need and our export team will reply within 24 hours with MOQ, lead time and specifications."}
      </p>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_340px]">
        <section aria-label={request ? requestLabel[request] : "Quote request form"} className="rounded-[14px] bg-white p-6 shadow-sm md:p-8">
          {product && (
            <p className="mb-6 rounded-lg bg-cream px-4 py-3 text-sm">
              Quote for: <strong className="text-navy">{product.name}</strong>
              {product.path && (
                <>
                  {" "}
                  · <Link href={product.path} className="underline">view product</Link>
                </>
              )}
            </p>
          )}
          {request ? (
            <>
              <SampleForm siteKey={siteKey} kind={request} products={product ? `${product.name} (${product.division})` : ""} />
              <p className="mt-6 text-sm text-ink/70">
                Need a price quote instead? <Link href="/contact" className="font-semibold text-navy underline">Open the quote form</Link>.
              </p>
            </>
          ) : (
            <>
              <QuoteForm
                siteKey={siteKey}
                initial={{
                  name: one(sp.name),
                  email: one(sp.email),
                  message: one(sp.message),
                  divisions,
                  products: product ? `• ${product.name} (${product.division})` : undefined,
                }}
              />
              <p className="mt-8 border-t border-black/10 pt-5 text-sm text-ink/70">
                Only want samples or a catalogue? <Link href="/contact?request=samples" className="font-semibold text-navy underline">Request samples</Link> ·{" "}
                <Link href="/contact?request=catalogue" className="font-semibold text-navy underline">Request catalogue</Link>
              </p>
            </>
          )}
        </section>

        <aside className="space-y-5 lg:sticky lg:top-32" aria-label="Contact details">
          <div className="rounded-[14px] bg-navy p-6 text-cream">
            <h2 className="font-display text-xl font-bold !text-cream">Talk to our export team</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-gold">
                  <Phone size={16} aria-hidden /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-gold">
                  <Mail size={16} aria-hidden /> {site.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-cream/85">
                <Clock size={16} aria-hidden /> {site.hours}
              </li>
            </ul>
            <p className="mt-4 text-sm text-gold">Reply within 24 hours</p>
            <div className="mt-5 flex flex-col gap-2">
              <WhatsAppButton className="!py-3 !text-sm" label="Chat on WhatsApp" />
              {["Leather Goods", "Premium Rice", "Pink Himalayan Salt"].map((d) => (
                <WhatsAppButton key={d} division={d} label={d} className="!bg-white/10 !text-cream hover:!bg-white/20 !py-2" />
              ))}
            </div>
          </div>
          <p className="text-xs text-ink/70">We never share your details. No prices are shown on this website — every product is quoted to your quantity, specification and destination.</p>
        </aside>
      </div>
    </div>
  );
}
