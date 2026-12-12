import Image from "next/image";
import { Factory, Globe2, ShieldCheck, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { gt } from "@/lib/images";

const points = [
  { icon: Factory, title: "Direct from Source", text: "We work directly with certified manufacturers, eliminating middlemen." },
  { icon: ShieldCheck, title: "Quality Certified", text: "ISO-certified processes, SGS inspections and pre-shipment checks." },
  { icon: Globe2, title: "Global Logistics", text: "End-to-end shipping support: documentation, customs and delivery." },
];

export function AboutTeaser() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
          <Image src={gt("ind.jpg")} alt="Leather craftsmanship and finished leather products" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          {/* TODO(client-video): make this a real factory-video trigger once the video is supplied. */}
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-navy-deep/80 py-2 pl-2 pr-4 text-xs text-cream backdrop-blur">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy-deep">
              <Play size={16} aria-hidden fill="currentColor" />
            </span>
            Factory video — coming soon
          </div>
        </Reveal>

        <div>
          <SectionHeading align="left" eyebrow="About Global Tajar" title="From a single trade desk in Lahore to a global export brand." sub="Founded in 2013 to bridge Pakistan's world-class manufacturing and international B2B buyers who demand quality, reliability and transparency." />
          <ul className="mt-8 space-y-5">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                  <p.icon size={22} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <p className="text-sm text-ink/70">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/about">About Us</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
