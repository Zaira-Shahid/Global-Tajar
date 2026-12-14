import type { Metadata } from "next";
import Link from "next/link";
import { Boxes, MapPin, ScanSearch, Weight } from "lucide-react";
import { DivisionCard } from "@/components/division/DivisionCard";
import { DivisionHero } from "@/components/division/DivisionHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { ricePacking, riceSpecRows } from "@/data/rice";
import { getRiceVarieties } from "@/lib/content";

export const metadata: Metadata = {
  title: "Basmati & Long-Grain Rice Exporter",
  description: "Super Kernel, 1121 and 1509 Basmati, PK-386, IRRI-6/9 and broken rice from Punjab, Pakistan. Sortex-cleaned, export-packed. MOQ from 5 MT.",
  alternates: { canonical: "/rice" },
};

const intro = [
  { icon: MapPin, title: "Punjab-grown", text: "Grown in Punjab, Pakistan's Basmati belt, and milled to international food-grade standards." },
  { icon: ScanSearch, title: "Sortex-cleaned", text: "Sorted and graded for uniform grain, with SGS-verified quality on request." },
  { icon: Boxes, title: "Export packing", text: "Retail packs and bulk PP or jute bags, with private-label printing available." },
];

export const revalidate = 300;

export default async function RicePage() {
  const riceVarieties = await getRiceVarieties();
  // Comparison table: only rows where at least one variety has data; the rest are confirmed on quotation.
  const table = riceVarieties.map((v) => ({ v, rows: riceSpecRows(v) }));
  const labels = table[0].rows.map((r) => r.label).filter((_, i) => table.some((t) => t.rows[i].value !== "On request"));

  return (
    <div data-division="rice">
      <DivisionHero
        division="rice"
        crumbs={[{ label: "Home", href: "/" }, { label: "Premium Rice" }]}
        eyebrow="Rice Division"
        title="Export-Grade Basmati & Long-Grain Rice"
        text="Super Kernel, 1121 and 1509 Basmati, PK-386 and IRRI rice — Punjab-grown, sortex-cleaned and export-packed. MOQ from 5 MT."
        image={riceVarieties[0].image}
        imageAlt="Super Kernel Basmati rice"
        quoteLabel="Get Rice Quote"
        waDivision="Premium Rice"
      />

      <Section>
        <SectionHeading eyebrow="From Field to Container" title="Quality You Can Verify" sub="Every shipment comes with full documentation, and third-party inspection is available on request." />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {intro.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 0.08} className="rounded-[14px] bg-white p-7 shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                <it.icon size={26} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="varieties" className="bg-white">
        <SectionHeading eyebrow="Varieties" title="Our Rice Range" sub="Photographs are illustrative; samples are available on request." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {riceVarieties.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={(i % 3) * 0.06}>
              <DivisionCard division="rice" href={`/rice/${v.slug}`} name={v.name} text={v.tagline} image={v.image} chips={v.types} meta={`MOQ ${v.spec.moq}`} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="compare">
        <SectionHeading eyebrow="Specifications" title="Compare Varieties" sub="Indicative specifications — final specs are confirmed on quotation." />
        <div className="mt-10 overflow-x-auto rounded-[14px] bg-white shadow-sm" tabIndex={0} role="region" aria-label="Rice variety comparison table">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy text-cream">
                <th scope="col" className="sticky left-0 z-10 bg-navy px-4 py-3 font-semibold">Specification</th>
                {table.map(({ v }) => (
                  <th key={v.slug} scope="col" className="px-4 py-3 font-semibold">
                    <Link href={`/rice/${v.slug}`} className="underline-offset-2 hover:underline">{v.name}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label) => (
                <tr key={label} className="border-t border-black/10 align-top">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-navy">{label}</th>
                  {table.map(({ v, rows }) => {
                    const val = rows.find((r) => r.label === label)!.value;
                    return (
                      <td key={v.slug} className={`px-4 py-3 ${val === "On request" ? "text-ink/70" : "text-ink/85"}`}>{val}</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink/70">Purity, polish, crop year and container loads (per 20′ / 40′) are confirmed on quotation.</p>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Packaging" title="Packing Options" sub="From retail packs to full containers — all available with your branding." />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { title: "Retail packs", items: ricePacking.retail, icon: Weight },
            { title: "Bulk bags", items: ricePacking.bulk, icon: Boxes },
            { title: "Private label", items: ricePacking.other, icon: MapPin },
          ].map((p) => (
            <li key={p.title} className="rounded-[14px] bg-cream p-6">
              <p.icon aria-hidden className="text-[var(--accent-text)]" />
              <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/80">
                {p.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        {/* TODO(client-photo): bag mock-ups and container-loading photos (brief §7). */}
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-[14px] border-2 border-gold/60 bg-white p-8 text-center shadow-[var(--shadow-card)]">
          <Eyebrow>Wholesale terms</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold">Minimum Order Quantity</h2>
          <p className="mt-3 font-display text-4xl font-bold text-[var(--accent-text)]">5 MT</p>
          <p className="mt-2 text-sm text-ink/75">Basmati from 5 metric tons · IRRI-6 from 10 metric tons. Trial orders may be possible — ask us.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact?division=rice">Get Rice Quote</Button>
            <WhatsAppButton division="Premium Rice" className="!px-6 !py-3 !text-sm" />
          </div>
        </div>
      </Section>

      <CtaBand division="Premium Rice" title="Source premium rice from Pakistan" text="Tell us the variety, quantity, packing and destination port. We reply within 24 hours." quoteHref="/contact?division=rice" quoteLabel="Get Rice Quote" />
    </div>
  );
}
