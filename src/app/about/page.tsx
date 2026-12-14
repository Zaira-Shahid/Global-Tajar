import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Handshake, Leaf, Target, Timer, Award } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Certifications } from "@/components/home/Certifications";
import { VerticalTimeline } from "@/components/pages/VerticalTimeline";
import { getCertifications, getTeam, getTimeline } from "@/lib/content";
import { coreValues, missionVision } from "@/data/timeline";
import { site } from "@/data/site";
import { local, shop } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Global Tajar — Pakistan Export Company",
  description: "Founded in 2013 in Lahore, Global Tajar exports leather goods, premium rice and Pink Himalayan salt to 40+ countries, working directly with manufacturers.",
  alternates: { canonical: "/about" },
};

const icons = [Award, Handshake, Timer, Leaf];
const facilities = [
  { name: "Lahore facility", text: "Our head office and new facility, inaugurated in 2025.", photo: local("lahore-badshahi"), alt: "Badshahi Mosque, Lahore", tag: "Lahore city" },
  { name: "Sialkot partner factories", text: "Leather goods manufacturing with our Sialkot partners.", photo: local("leather-workshop"), alt: "A leather workshop", tag: "Illustrative photo" },
  { name: "Khewra salt mines", text: "Himalayan salt sourced directly from Khewra, Punjab.", photo: local("khewra-mine-walls"), alt: "Inside the Khewra Salt Mine", tag: null },
  { name: "Punjab rice mills", text: "Basmati and long-grain rice milled and packed in Punjab.", photo: local("rice-processing"), alt: "Grain being unloaded at a mill", tag: "Illustrative photo" },
];

export const revalidate = 300;

export default async function AboutPage() {
  const [{ ceo }, timeline, certs] = await Promise.all([getTeam(), getTimeline(), getCertifications()]);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="Our Story"
        title="From a single trade desk in Lahore to a global export brand"
        text="Our journey is built on trust, quality and consistent delivery."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title="Built on Integrity, Driven by Excellence" />
            <div className="mt-6 space-y-4 text-ink/80">
              <p>
                Global Tajar was established in {site.founded} as a specialised B2B export company based in Lahore, Pakistan. We began by exporting Himalayan pink salt to European buyers, and over the years expanded into leather goods and premium rice — three categories where Pakistan genuinely excels on the world stage.
              </p>
              <p>What sets us apart is simple: we are not middle traders. We work directly with manufacturers and manage the entire export chain — from the factory floor to your warehouse. Our clients get factory-direct sourcing with full documentation and post-shipment support.</p>
              <p>Today we serve 500+ buyers in 40+ countries, and we continue to grow through referrals, long-term partnerships and an uncompromising commitment to quality.</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
            <Image src={shop("DSC04018_1_-min_1.jpg", 1400)} alt="Handcrafted leather duffle bag" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      <section className="bg-navy py-14" aria-label="Global Tajar in numbers">
        <ul className="mx-auto grid max-w-[1000px] grid-cols-1 gap-8 px-5 text-center sm:grid-cols-3">
          {[
            { v: site.stats.countries, l: "Countries" },
            { v: site.stats.buyers, l: "B2B clients" },
            { v: site.stats.years, l: "Years of experience" },
          ].map((s) => (
            <li key={s.l}>
              <p className="font-display text-5xl font-bold text-gold">
                <Counter to={s.v} />
              </p>
              <p className="mt-1 text-sm uppercase tracking-wider text-cream/75">{s.l}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <SectionHeading eyebrow="Purpose" title="Mission & Vision" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: missionVision.mission },
            { icon: Eye, title: "Our Vision", text: missionVision.vision },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08} className="rounded-[14px] bg-white p-8 shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                <m.icon size={26} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{m.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/80">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="journey" className="bg-white">
        <SectionHeading eyebrow="Our Journey" title="A Decade of Growth" sub="Every milestone reflects years of hard work and trust earned from international clients." />
        <div className="mt-14">
          <VerticalTimeline items={timeline} />
        </div>
      </Section>

      <Section id="why-us">
        <SectionHeading eyebrow="What We Stand For" title="Our Core Values" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={v.title} delay={i * 0.07} className="rounded-[14px] bg-white p-7 shadow-sm">
                <Icon size={30} aria-hidden className="text-gold" />
                <h3 className="mt-4 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{v.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Where It Happens" title="Facilities & Partner Factories" />
        {/* TODO(client-photo): photos of each facility */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f) => (
            <li key={f.name} className="overflow-hidden rounded-[14px] bg-cream shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image src={f.photo} alt={f.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                {f.tag && <span className="absolute bottom-2 right-2 rounded-full bg-navy-deep/75 px-3 py-1 text-xs text-cream">{f.tag}</span>}
              </div>
              <p className="p-4 text-sm text-ink/75">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid items-center gap-10 overflow-hidden rounded-[14px] bg-navy text-cream shadow-[var(--shadow-card)] md:grid-cols-[260px_1fr]">
          <div className="relative aspect-[4/5] md:h-full">
            <Image src={ceo.photo} alt={`${ceo.name}, ${ceo.title}`} fill sizes="(min-width:768px) 260px, 100vw" className="object-cover object-top" />
          </div>
          <div className="p-6 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{ceo.title}</p>
            <h2 className="mt-2 font-display text-3xl font-bold !text-cream">{ceo.name}</h2>
            <blockquote className="mt-4 border-l-2 border-gold pl-4 text-cream/85">“{ceo.message}”</blockquote>
            <Link href="/leadership" className="mt-6 inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-soft">
              Meet our leadership <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </Section>

      <Certifications items={certs} />
      <CtaBand title="Let's build a long-term partnership" text="Join 500+ international buyers who trust Global Tajar for consistent quality and reliable delivery." />
    </>
  );
}
