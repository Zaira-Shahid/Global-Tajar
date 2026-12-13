import type { Metadata } from "next";
import { CheckCircle2, CreditCard, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStepper } from "@/components/pages/ProcessStepper";
import { exportDocuments, exportSupport, paymentTerms, shippingTerms } from "@/data/timeline";

export const metadata: Metadata = {
  title: "How We Work — Our Export Process from Inquiry to Delivery",
  description: "A transparent six-step export process: inquiry, quotation, samples, production, inspection and shipping. EXW, FOB and CIF terms, full export documentation, T/T and L/C payment.",
  alternates: { canonical: "/how-we-work" },
};

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "How We Work" }]}
        eyebrow="Our Export Process"
        title="From inquiry to your warehouse in six steps"
        text="A transparent, step-by-step process designed to give international buyers complete confidence."
      >
        <Button href="/contact">Send Your Inquiry</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="6-Step Process" title="Simple. Transparent. Professional." />
        <div className="mt-12">
          <ProcessStepper />
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="We Handle Everything" title="Full Export Support" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {exportSupport.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.07} className="rounded-[14px] bg-cream p-6">
              <CheckCircle2 aria-hidden className="text-gold" />
              <h3 className="mt-3 font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="shipping-terms">
        <SectionHeading eyebrow="Shipping Options" title="Incoterms We Offer" sub="FOB Karachi / Lahore, CIF and EXW — plus door-to-door logistics on request." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shippingTerms.map((t, i) => (
            <Reveal as="li" key={t.term} delay={i * 0.07} className="rounded-[14px] bg-white p-6 shadow-sm">
              <p className="font-display text-3xl font-bold text-gold">{t.term}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{t.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <FileText aria-hidden className="text-gold" /> Documents we provide
            </h2>
            <ul className="mt-5 space-y-2.5">
              {exportDocuments.map((d) => (
                <li key={d} className="flex items-center gap-2 text-ink/80">
                  <CheckCircle2 size={18} aria-hidden className="shrink-0 text-gold" /> {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
              <CreditCard aria-hidden className="text-gold" /> Payment terms
            </h2>
            <ul className="mt-5 space-y-2.5">
              {paymentTerms.map((d) => (
                <li key={d} className="flex items-center gap-2 text-ink/80">
                  <CheckCircle2 size={18} aria-hidden className="shrink-0 text-gold" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand title="Ready to place an order?" text="Send us your inquiry and we will handle everything from step 1 to step 6." quoteLabel="Send Inquiry Now" />
    </>
  );
}
