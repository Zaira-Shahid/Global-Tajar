"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faq";

export function FaqAccordion({ items: homeFaq }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section id="faq" className="bg-white">
      <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-black/10 rounded-[14px] border border-black/10 bg-cream">
        {homeFaq.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  id={`${uid}-h${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-p${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold text-navy"
                >
                  {f.q}
                  <ChevronDown aria-hidden className={`shrink-0 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <div
                id={`${uid}-p${i}`}
                role="region"
                aria-labelledby={`${uid}-h${i}`}
                className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-ink/75">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <Button href="/faq" variant="navy-outline">
          More Questions
        </Button>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </Section>
  );
}
