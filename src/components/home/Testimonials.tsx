"use client";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

// Real B2B testimonials only (client supplies them). Never reuse retail reviews from hidesleather.com.
// TODO(client-testimonials): fill this array and set site.flags.testimonials = true.
type Testimonial = { quote: string; name: string; company: string; country: string };
const testimonials: Testimonial[] = [];

export function Testimonials() {
  const [i, setI] = useState(0);
  const on = site.flags.testimonials && testimonials.length > 0;
  useEffect(() => {
    if (!on || testimonials.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [on]);
  if (!on) return null;
  const t = testimonials[i];
  return (
    <Section id="testimonials" className="bg-white">
      <SectionHeading eyebrow="Testimonials" title="Trusted by Buyers Worldwide" />
      <figure className="mx-auto mt-12 max-w-3xl text-center" aria-live="polite">
        <Quote size={36} aria-hidden className="mx-auto text-gold" />
        <blockquote className="mt-4 font-display text-2xl leading-snug text-navy md:text-3xl">{t.quote}</blockquote>
        <figcaption className="mt-5 text-sm text-ink/65">
          {t.name} · {t.company}, {t.country}
        </figcaption>
      </figure>
    </Section>
  );
}
