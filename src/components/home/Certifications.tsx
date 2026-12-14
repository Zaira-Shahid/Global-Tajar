"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { BadgeCheck, Landmark, Leaf, Microscope, Ship } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import type { Certification } from "@/data/certifications";

const icons = { iso: BadgeCheck, sgs: Microscope, haccp: Leaf, tdap: Landmark, exim: Ship };
const CertLightbox = dynamic(() => import("./CertLightbox"), { ssr: false });

export function Certifications({ items: certifications, showCta = true }: { items: Certification[]; showCta?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const withScan = certifications.filter((c) => c.scan);
  return (
    <Section id="certifications" className="bg-white">
      <SectionHeading eyebrow="Trust & Compliance" title="Certified & Compliant" sub="Documentation available on request for every shipment." />
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
        {certifications.map((c, i) => {
          const Icon = icons[c.key as keyof typeof icons] ?? BadgeCheck;
          const inner = (
            <>
              <Icon size={30} aria-hidden className="text-gold" />
              <span className="mt-3 font-display text-base font-bold text-navy">{c.name}</span>
              <span className="mt-1 text-xs text-ink/70">{c.note}</span>
            </>
          );
          const cls = "flex h-full flex-col items-center rounded-[14px] border border-black/10 bg-cream p-5 text-center";
          return (
            <Reveal as="li" key={c.key} delay={i * 0.06}>
              {c.scan ? (
                <button type="button" onClick={() => setOpen(withScan.indexOf(c))} className={`${cls} w-full transition-shadow hover:shadow-[var(--shadow-card)]`} aria-label={`View ${c.name} certificate`}>
                  {inner}
                </button>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </ul>
      {open !== null && <CertLightbox slides={withScan.map((c) => ({ src: c.scan!, alt: c.name }))} index={open} onClose={() => setOpen(null)} />}
      {showCta && (
        <div className="mt-10 text-center">
          <Button href="/quality">Our Quality Process</Button>
        </div>
      )}
    </Section>
  );
}
