import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, Gem, Pickaxe, Tag } from "lucide-react";
import { DivisionCard } from "@/components/division/DivisionCard";
import { DivisionHero } from "@/components/division/DivisionHero";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { saltGrades } from "@/data/salt";
import { getSaltCategories } from "@/lib/content";
import { local } from "@/lib/images";

export const metadata: Metadata = {
  title: "Pink Himalayan Salt Exporter",
  description: "Himalayan salt from the Khewra mines: edible grades, black and white salt, lamps, cooking blocks, bath salt and more. MOQ from 1 MT, private label available.",
  alternates: { canonical: "/salt" },
};

const origin = [
  { icon: Pickaxe, title: "Direct from Khewra", text: "We source directly from the Khewra Salt Mines in Punjab, Pakistan." },
  { icon: Gem, title: "Graded to your spec", text: "Fine, medium, coarse, granules and chunks — graded and packed to your requirements." },
  { icon: Tag, title: "Private-label ready", text: "Retail jars, pouches and grinder bottles with your own branding." },
];

const packaging = [
  { title: "Bulk", text: "25 kg bags or 1 MT packing for packers and distributors." },
  { title: "Retail jars", text: "Retail-ready glass or PET jars with private-label printing for grocery chains." },
  { title: "Grinder bottles", text: "Coarse salt in grinder bottles for retail and gifting." },
  { title: "Lamps & décor", text: "Branded gift and retail packaging for salt lamps and candle holders." },
];

export const revalidate = 300;

export default async function SaltPage() {
  const saltCategories = await getSaltCategories();
  return (
    <div data-division="salt">
      <DivisionHero
        division="salt"
        crumbs={[{ label: "Home", href: "/" }, { label: "Pink Himalayan Salt" }]}
        eyebrow="Salt Division"
        title="Pink Himalayan Salt from the Khewra Mines"
        text="Edible grades, black and white salt, lamps, cooking blocks, bath salt and more — natural Himalayan salt, graded, packed and shipped worldwide. MOQ from 1 MT."
        image={local("khewra-mine-lake")}
        imageAlt="Inside the Khewra Salt Mine"
        quoteLabel="Get Salt Quote"
        waDivision="Pink Himalayan Salt"
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="Origin" title="Natural Salt, Straight from the Mine" sub="Himalayan pink salt is mined at Khewra in Pakistan's Punjab. It was the product Global Tajar was founded on in 2013 — and the first full container we shipped to Europe." />
            <ul className="mt-8 space-y-5">
              {origin.map((o, i) => (
                <Reveal as="li" key={o.title} delay={i * 0.08} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                    <o.icon size={22} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{o.title}</h3>
                    <p className="text-sm text-ink/75">{o.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
            {/* Real Khewra photo (CC0). TODO(client-video): mine video (brief §8). */}
            <Image src={local("khewra-mine-walls")} alt="Salt walls and brine pool inside the Khewra Salt Mine" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      <Section id="categories" className="bg-white">
        <SectionHeading eyebrow="Range" title="Salt Categories" />
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {saltCategories.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 3) * 0.06} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
              <DivisionCard division="salt" href={`/salt/${c.slug}`} name={c.name} text={c.blurb} image={c.image} chips={c.products.slice(0, 3)} meta={`MOQ ${c.moq.split(" (")[0]}`} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="grades">
        <SectionHeading eyebrow="Edible Salt" title="Grades & Mesh Sizes" sub="Fine to coarse grades for retail, culinary and industrial packers." />
        <div className="mt-10 overflow-x-auto rounded-[14px] bg-white shadow-sm" tabIndex={0} role="region" aria-label="Salt grades and mesh sizes">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy text-cream">
                <th scope="col" className="px-4 py-3 font-semibold">Grade</th>
                <th scope="col" className="px-4 py-3 font-semibold">Size</th>
                <th scope="col" className="px-4 py-3 font-semibold">Typical use</th>
              </tr>
            </thead>
            <tbody>
              {saltGrades.map((g) => (
                <tr key={g.grade} className="border-t border-black/10">
                  <th scope="row" className="px-4 py-3 font-semibold text-navy">{g.grade}</th>
                  <td className={`px-4 py-3 ${g.size ? "text-ink/85" : "text-ink/70"}`}>{g.size ?? "On request"}</td>
                  <td className="px-4 py-3 text-ink/80">{g.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* TODO(client-photo): mesh-size comparison shot (brief §8) */}
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Packaging" title="Custom Packaging" sub="Your brand, your pack size — from bulk bags to retail-ready jars." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packaging.map((p) => (
            <li key={p.title} className="rounded-[14px] bg-cream p-6">
              <Boxes aria-hidden className="text-[var(--accent-text)]" />
              <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-[14px] border-2 border-gold/60 bg-white p-8 text-center shadow-[var(--shadow-card)]">
          <Eyebrow>Wholesale terms</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold">Minimum Order Quantity</h2>
          <p className="mt-3 font-display text-4xl font-bold text-[var(--accent-text)]">1 MT</p>
          <p className="mt-2 text-sm text-ink/75">Bulk salt from 1 metric ton · salt lamps from 500 pieces · retail jars from 2,000 units.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact?division=salt">Get Salt Quote</Button>
            <WhatsAppButton division="Pink Himalayan Salt" className="!px-6 !py-3 !text-sm" />
          </div>
        </div>
      </Section>

      <CtaBand division="Pink Himalayan Salt" title="Source Himalayan salt from Pakistan" text="Tell us the grade, quantity, packing and destination. We reply within 24 hours." quoteHref="/contact?division=salt" quoteLabel="Get Salt Quote" />
    </div>
  );
}
