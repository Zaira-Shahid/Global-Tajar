import Image from "next/image";
import type { Metadata } from "next";
import { Boxes, Brush, CheckCircle2, ClipboardList, Factory, Palette, PenTool, Stamp } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { QuoteForm } from "@/components/inquiry/QuoteForm";
import { shop, local } from "@/lib/images";

export const metadata: Metadata = {
  title: "Private Label & OEM Manufacturing",
  description: "We make leather goods, rice and Himalayan salt under your brand: logo embossing, custom colours, private-label packaging, labels and barcodes.",
  alternates: { canonical: "/private-label" },
};

const divisions = [
  { title: "Leather goods", color: "bg-leather", items: ["Logo embossing / debossing", "Custom colours and linings", "Hardware finishes", "Labels and barcodes", "Branded dust bags, boxes and gift packaging"] },
  { title: "Premium rice", color: "bg-rice", items: ["Private-label printed bags", "Custom pack sizes (1 – 50 kg)", "Retail packs: 1, 2, 5 and 10 kg", "PP and jute bags, 25 / 50 kg", "Labels and barcodes"] },
  { title: "Himalayan salt", color: "bg-[#c27373]", items: ["Private-label glass and PET jars", "Pouches and grinder bottles", "Custom grades and sizes", "Branded gift packaging for lamps", "Labels and barcodes"] },
];
const steps = [
  { icon: ClipboardList, title: "Brief", text: "Tell us the products, quantities and your branding ideas." },
  { icon: PenTool, title: "Design", text: "Share logo and artwork; we prepare mock-ups for your approval." },
  { icon: Palette, title: "Sample", text: "A branded sample is produced for your inspection." },
  { icon: CheckCircle2, title: "Approval", text: "You approve the sample, specification and packaging." },
  { icon: Factory, title: "Production", text: "We produce, inspect and ship your private-label order." },
];

export default function PrivateLabelPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Private Label" }]}
        eyebrow="Private Label / OEM"
        title="We manufacture under your brand"
        text="Custom logo, packaging, sizes and labels across leather goods, rice and Himalayan salt — for qualifying orders."
      />

      <Section>
        <SectionHeading eyebrow="What We Customise" title="Options by Division" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {divisions.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 0.08} className="overflow-hidden rounded-[14px] bg-white shadow-sm">
              <h3 className={`${d.color} p-5 font-display text-xl font-bold !text-white`}>{d.title}</h3>
              <ul className="space-y-2.5 p-6 text-sm text-ink/80">
                {d.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Stamp size={16} aria-hidden className="mt-0.5 shrink-0 text-gold" /> {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="How It Works" title="From Brief to Production" />
        <ol className="mt-12 grid gap-5 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.07} className="text-center">
              <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-gold">
                <s.icon size={26} aria-hidden />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-deep">{i + 1}</span>
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Preview" title="See your logo on the product" sub="Drag the slider for an illustration of logo embossing. Real branded samples are produced for your approval." />
            <div className="mt-8 grid grid-cols-3 gap-3">
              {/* Illustrative stock examples. TODO(client-photo): custom packaging gallery (brief §10) */}
              {([["Branded boxes", "pack-box"], ["Retail jars", "pack-jars"], ["Printed bags", "pack-bag"]] as const).map(([l, file]) => (
                <div key={l} className="aspect-square overflow-hidden rounded-[14px]">
                  <figure className="relative h-full w-full">
                    <Image src={local(file)} alt={`${l} (illustrative example)`} fill sizes="(min-width:1024px) 16vw, 33vw" className="object-cover" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-navy-deep/75 px-2 py-1 text-center text-xs text-cream">{l}</figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
          <BeforeAfter src={shop("empty_bag.png", 1000)} alt="Leather duffle bag" />
        </div>
      </Section>

      <Section id="start" className="bg-white">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Start Now" title="Start your private-label project" sub="Tell us about your brand and attach your logo or artwork. We reply within 24 hours." />
          <div className="mt-10 rounded-[14px] bg-cream p-6 md:p-8">
            <QuoteForm siteKey={process.env.TURNSTILE_SITE_KEY} useInquiryList={false} initial={{ privateLabel: "Yes", message: "Private-label project — brand / artwork details:" }} />
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink/70">
            <Brush size={16} aria-hidden /> <Boxes size={16} aria-hidden /> Logo and artwork upload: PDF, image, AI/EPS or ZIP up to 4 MB.
          </p>
        </div>
      </Section>

      <CtaBand title="Have a brand in mind?" text="Send us your brief — even a rough idea is enough to start." quoteHref="#start" quoteLabel="Start the Project" />
    </>
  );
}
