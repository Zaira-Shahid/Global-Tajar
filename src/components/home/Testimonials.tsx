"use client";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";

// Real B2B testimonials only (entered in the CMS). Never reuse retail reviews from hidesleather.com.
// The section stays hidden while there are none.
type Testimonial = { quote: string; name: string; company?: string; country?: string };

export function Testimonials({ items: testimonials }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [testimonials.length]);
  if (!testimonials.length) return null;
  const t = testimonials[i % testimonials.length];
  return (
    <Section id="testimonials" className="bg-white">
      <SectionHeading eyebrow="Testimonials" title="Trusted by Buyers Worldwide" />
      <figure className="mx-auto mt-12 max-w-3xl text-center" aria-live="polite">
        <Quote size={36} aria-hidden className="mx-auto text-gold" />
        <blockquote className="mt-4 font-display text-2xl leading-snug text-navy md:text-3xl">{t.quote}</blockquote>
        <figcaption className="mt-5 text-sm text-ink/70">{[t.name, t.company, t.country].filter(Boolean).join(" · ")}</figcaption>
      </figure>
    </Section>
  );
}
