import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import type { ceo as Ceo, TeamMember } from "@/data/team";
import { FlipCard } from "./FlipCard";
import { waLink } from "@/lib/whatsapp";

export function LeadershipPreview({ ceo, team }: { ceo: typeof Ceo; team: TeamMember[] }) {
  return (
    <Section id="leadership">
      <SectionHeading eyebrow="Leadership" title="The People Behind the Brand" sub="Experienced professionals with deep roots in international trade, manufacturing and global logistics." />

      <Reveal className="mt-14 grid items-center gap-10 overflow-hidden rounded-[14px] bg-navy text-cream shadow-[var(--shadow-card)] md:grid-cols-[320px_1fr]">
        <div className="relative aspect-[4/5] md:h-full md:min-h-[420px]">
          <Image src={ceo.photo} alt={`${ceo.name}, ${ceo.title}`} fill sizes="(min-width:768px) 320px, 100vw" className="object-cover object-top" />
        </div>
        <div className="p-6 md:py-10 md:pr-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{ceo.title}</p>
          <h3 className="mt-2 font-display text-3xl font-bold !text-cream">{ceo.name}</h3>
          <blockquote className="mt-5 border-l-2 border-gold pl-4 text-base leading-relaxed text-cream/85 md:text-lg">“{ceo.message}”</blockquote>
          <ul className="mt-6 flex flex-wrap gap-8">
            {ceo.stats.map((s) => (
              <li key={s.label}>
                <p className="font-display text-3xl font-bold text-gold">
                  <Counter to={s.value} />
                </p>
                <p className="text-xs uppercase tracking-wider text-cream/65">{s.label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/leadership">Meet Our Leadership</Button>
            <Button href={waLink()} variant="whatsapp">
              <MessageCircle size={18} aria-hidden /> WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.filter((m) => m.showOnHome).sort((a, b) => a.order - b.order).map((m, i) => (
          <Reveal key={m.name} delay={i * 0.08}>
            <FlipCard m={m} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
