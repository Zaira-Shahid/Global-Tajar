import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Droplets, Layers, Package, Palette, Scissors, Sparkles, Stamp, Tag, Wrench, Spool } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { getLeather } from "@/lib/content";
import { b2bDefaults, categoryCount, categoryCover } from "@/data/leather";
import { colourHex, swatchFile } from "@/data/colours";
import { shop } from "@/lib/images";

export const metadata: Metadata = {
  title: "Leather Goods Exporter from Pakistan",
  description: "Handcrafted full-grain leather bags, wallets, belts, jackets and corporate gifts from Pakistan. Wholesale, private label and OEM for EU, USA and Gulf buyers.",
  alternates: { canonical: "/leather" },
};

const types = [
  // TODO(client-confirm): leather types to feature (brief §6.2 lists cowhide, buffalo, goat, sheep).
  { name: "Full-grain cowhide", text: "Our core material for bags, belts and wallets." },
  { name: "Buffalo leather", text: "Durable, characterful leather for rugged styles." },
  { name: "Lambskin", text: "Soft, supple leather for jackets, coats and gloves." },
  { name: "Shearling", text: "Warm shearling collars for outerwear." },
];
const swatches = ["Saddle Brown", "Antique Brown", "Black", "Bordeaux", "Hazelnut", "Cognac"];
const customise = [
  { icon: Stamp, label: "Logo embossing / debossing" },
  { icon: Palette, label: "Custom colours" },
  { icon: Layers, label: "Linings" },
  { icon: Wrench, label: "Hardware" },
  { icon: Tag, label: "Labels & barcodes" },
  { icon: Package, label: "Custom packaging" },
];
// TODO(client-photo): the brief wants photos on each process step.
const process = [
  { icon: Layers, label: "Hide selection" },
  { icon: Droplets, label: "Tanning" },
  { icon: Scissors, label: "Cutting" },
  { icon: Spool, label: "Stitching" },
  { icon: Sparkles, label: "Finishing" },
  { icon: BadgeCheck, label: "Quality control" },
];

export const revalidate = 300;

export default async function LeatherPage() {
  const { styles, categories: leatherCategories } = await getLeather();
  return (
    <div data-division="leather">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 md:py-28" aria-label="Leather goods">
        <Image src={shop("MAR07429_1_1_-min_1_1.jpg", 1920)} alt="" fill priority sizes="100vw" quality={65} className="-z-10 object-cover object-[50%_45%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/30" />
        <div className="mx-auto max-w-[1280px] px-5 md:px-6">
          <Breadcrumbs onDark items={[{ label: "Home", href: "/" }, { label: "Leather Goods" }]} />
          <Eyebrow onDark className="mt-8">Leather Division</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight !text-cream md:text-6xl">Handcrafted Full-Grain Leather, Made in Pakistan</h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/85">
            Bags, belts, wallets, jackets and corporate gifts — crafted in Sialkot and Lahore and exported to buyers in the EU, USA and Gulf. Wholesale, private label and OEM.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact?division=leather">Get Leather Quote</Button>
            <Button href="#categories" variant="light-outline">Browse Categories</Button>
            <WhatsAppButton division="Leather Goods" label="WhatsApp" className="!px-6 !py-3 !text-sm" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section id="categories">
        <SectionHeading eyebrow="Catalogue" title="Shop by Category" sub="Every style is available for wholesale, in custom colours, with your logo and packaging." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leatherCategories.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 4) * 0.06}>
              <Link href={`/leather/${c.slug}`} className="group block overflow-hidden rounded-[14px] bg-white shadow-sm transition-shadow hover:shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f1ece2]">
                  <Image src={shop(categoryCover(c.slug, styles, leatherCategories), 700)} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-deep/80 px-3 py-1 text-xs font-semibold text-cream">{categoryCount(c.slug, styles)} styles</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold">{c.name}</h3>
                  <p className="mt-2 text-sm text-ink/70">{c.short}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-leather">
                    View range <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Leather types & finishes */}
      <Section className="bg-white">
        <SectionHeading eyebrow="Leather & Finishes" title="Leather Types and Colours" sub="Natural full-grain character that develops a rich patina with use." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <li key={t.name} className="rounded-[14px] bg-cream p-6">
              <h3 className="font-display text-lg font-bold">{t.name}</h3>
              <p className="mt-2 text-sm text-ink/70">{t.text}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap justify-center gap-6" aria-label="Signature colours">
          {swatches.map((name) => {
            const f = swatchFile[name.toLowerCase()];
            return (
              <li key={name} className="flex flex-col items-center gap-2">
                {f ? (
                  <Image src={shop(f, 160)} alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover shadow-md ring-2 ring-white" />
                ) : (
                  <span className="block h-[72px] w-[72px] rounded-full shadow-md ring-2 ring-white" style={{ background: colourHex[name.toLowerCase()] }} />
                )}
                <span className="text-sm font-medium text-navy">{name}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-center text-sm text-ink/70">Custom colours available on request.</p>
      </Section>

      {/* Customisation */}
      <Section>
        <SectionHeading eyebrow="Private Label" title="Make It Yours" sub="Every style can be produced under your brand." />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {customise.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.05} className="flex flex-col items-center gap-3 rounded-[14px] bg-white p-5 text-center shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
                <c.icon size={22} aria-hidden />
              </span>
              <span className="text-sm font-medium">{c.label}</span>
            </Reveal>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Button href="/private-label">Private Label Details</Button>
        </div>
      </Section>

      {/* Process */}
      <Section className="bg-navy">
        <SectionHeading onDark eyebrow="Craftsmanship" title="From Hide to Finished Product" />
        <ol className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-6">
          {process.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.06} className="flex flex-col items-center gap-3 text-center">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 text-gold">
                <s.icon size={26} aria-hidden />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-deep">{i + 1}</span>
              </span>
              <span className="text-sm font-medium text-cream">{s.label}</span>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* MOQ & lead time */}
      <Section>
        <div className="mx-auto max-w-3xl rounded-[14px] border-2 border-gold/60 bg-white p-8 text-center shadow-[var(--shadow-card)]">
          <Eyebrow>Wholesale terms</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold">MOQ &amp; Lead Time</h2>
          <dl className="mt-6 grid gap-4 text-left sm:grid-cols-2">
            <div className="rounded-lg bg-cream p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/70">Minimum order</dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy">{b2bDefaults.moq}</dd>
            </div>
            <div className="rounded-lg bg-cream p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/70">Lead time</dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy">{b2bDefaults.leadTime}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact?division=leather">Get Leather Quote</Button>
            <WhatsAppButton division="Leather Goods" className="!px-6 !py-3 !text-sm" />
          </div>
        </div>
      </Section>

      <CtaBand division="Leather Goods" title="Source leather goods from Pakistan" text="Tell us the styles, quantities and destination. We reply within 24 hours with MOQ, lead time and specifications." quoteHref="/contact?division=leather" quoteLabel="Get Leather Quote" />
    </div>
  );
}
