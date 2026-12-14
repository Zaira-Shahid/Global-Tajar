import type { Metadata } from "next";
import { Anchor, Globe2, Plane, Ship } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/SectionHeading";
import { GlobalReach } from "@/components/home/GlobalReach";

export const metadata: Metadata = {
  title: "Global Reach — Export Markets Worldwide",
  description: "Global Tajar exports from Pakistan to buyers across Europe, North America, the Middle East and Asia Pacific — FCL, LCL and air freight with full documentation.",
  alternates: { canonical: "/global-reach" },
};

const ways = [
  { icon: Ship, title: "Sea freight", text: "FCL and LCL from Karachi, Lahore (dry port) and Port Qasim." },
  { icon: Plane, title: "Air freight", text: "For samples and urgent orders, coordinated with leading carriers." },
  { icon: Anchor, title: "Your terms", text: "EXW, FOB or CIF — or door-to-door on request." },
];

export default function GlobalReachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Global Reach" }]}
        eyebrow="Export Markets"
        title="From Pakistan to buyers worldwide"
        text="Active buyers across the EU, the Gulf, North America and Asia Pacific — with experience in each region's import requirements."
      />
      <GlobalReach showCta={false} />
      <Section className="bg-white">
        <ul className="grid gap-5 md:grid-cols-3">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 0.08} className="rounded-[14px] bg-cream p-7">
              <w.icon aria-hidden className="text-gold" size={30} />
              <h3 className="mt-4 font-display text-xl font-bold">{w.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{w.text}</p>
            </Reveal>
          ))}
        </ul>
        {/* TODO(client-content): short buyer case studies per region (brief §10) once the client supplies them */}
        <p className="mt-8 text-center text-ink/75">
          <Globe2 size={18} aria-hidden className="mr-2 inline-block align-[-3px] text-gold" />
          Don’t see your country? Ask us, or see <Link href="/how-we-work" className="font-semibold text-navy underline">how we work</Link>.
        </p>
      </Section>
      <CtaBand title="Shipping to your country?" text="Tell us your destination port and we will quote the best route and terms." />
    </>
  );
}
