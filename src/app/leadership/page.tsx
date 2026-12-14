import type { Metadata } from "next";
import Image from "next/image";
import { Languages, MessageCircle, Zap, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { TeamGrid } from "@/components/pages/TeamGrid";
import { teamStrengths } from "@/data/team";
import { getTeam } from "@/lib/content";
import { site } from "@/data/site";
import { absUrl } from "@/lib/urls";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Our Leadership",
  description: "Meet the leadership of Global Tajar: Col Dr Talat Mehmood (Retd), Founder & CEO, and the team behind every export shipment.",
  alternates: { canonical: "/leadership" },
};

const strengthIcons = [Globe2, Languages, Zap];

export const revalidate = 300;

export default async function LeadershipPage() {
  const { ceo, team } = await getTeam();
  const members = [...team].sort((a, b) => a.order - b.order);
  const person = (name: string, job: string, image: string) => ({
    "@type": "Person",
    name,
    jobTitle: job,
    image,
    worksFor: { "@type": "Organization", name: site.name, url: absUrl("/") },
  });
  const ld = { "@context": "https://schema.org", "@graph": [person(ceo.name, ceo.title, ceo.photo), person(members[0].name, members[0].title, members[0].photo)] };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
        eyebrow="The People Behind the Brand"
        title="Our Leadership"
        text="Experienced professionals in international trade, manufacturing and global logistics — with one goal: putting Pakistan on the global export map."
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
            <Image src={ceo.photo} alt={`${ceo.name}, ${ceo.title}`} fill priority sizes="(min-width:1024px) 380px, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5f1a]">Meet our CEO</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{ceo.name}</h2>
            <p className="mt-1 font-semibold text-[#7a5f1a]">{ceo.title}</p>
            <p className="mt-5 leading-relaxed text-ink/80">{ceo.fullBio}</p>
            {/* ceo.education intentionally not shown until the client provides it */}
            <ul className="mt-6 flex flex-wrap gap-8">
              {ceo.stats.map((s) => (
                <li key={s.label}>
                  <p className="font-display text-4xl font-bold text-navy">
                    <Counter to={s.value} />
                  </p>
                  <p className="text-xs uppercase tracking-wider text-ink/70">{s.label}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {ceo.linkedin && <Button href={ceo.linkedin} variant="navy-outline">LinkedIn</Button>}
              <Button href="/contact">Send a Message</Button>
              <Button href={waLink()} variant="whatsapp">
                <MessageCircle size={18} aria-hidden /> WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span aria-hidden className="font-display text-7xl leading-none text-gold">“</span>
          <blockquote className="-mt-4 font-display text-2xl leading-snug text-navy md:text-3xl">{ceo.message}</blockquote>
          <span aria-hidden className="mx-auto mt-6 block h-0.5 w-16 bg-gold" />
          <p className="mt-4 font-semibold text-navy">{ceo.name}</p>
          <p className="text-sm text-ink/70">{ceo.title}</p>
          {/* TODO(client-message): real letter + signature image (and optional 30–60 s video) */}
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Leadership Team" title="The Experts Behind Every Shipment" sub="Each department is led by a specialist. Select a card to read the full profile." />
        <div className="mt-12">
          <TeamGrid members={members} />
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Team Strengths" title="What Makes Our Team Different" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {teamStrengths.map((s, i) => {
            const Icon = strengthIcons[i];
            return (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="rounded-[14px] bg-cream p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                  <Icon size={26} aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{s.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <CtaBand title="Ready to start a conversation?" text="Our team handles every inquiry personally. Tell us what you need and we will reply within 24 hours." quoteLabel="Contact Our Team" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
