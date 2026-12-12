"use client";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/timeline";

export function HowWeWork() {
  const root = useRef<HTMLDivElement>(null);

  // GSAP + ScrollTrigger are loaded only when the timeline is about to scroll into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-dot]"));
    const light = (count: number) => dots.forEach((d, i) => d.toggleAttribute("data-on", i < count));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fill = el.querySelector<HTMLElement>("[data-fill]");
    if (reduce) {
      light(dots.length);
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled || !fill) return;
        gsap.registerPlugin(ScrollTrigger);
        const horizontal = window.matchMedia("(min-width: 1024px)").matches;
        ctx = gsap.context(() => {
          gsap.set(fill, { transformOrigin: horizontal ? "0 50%" : "50% 0", scaleX: horizontal ? 0 : 1, scaleY: horizontal ? 1 : 0 });
          gsap.to(fill, {
            [horizontal ? "scaleX" : "scaleY"]: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.querySelector("[data-track]"),
              start: horizontal ? "top 75%" : "top 70%",
              end: horizontal ? "top 35%" : "bottom 55%",
              scrub: 0.4,
              onUpdate: (self) => light(self.progress > 0 ? Math.max(1, Math.ceil(self.progress * dots.length - 0.001)) : 0),
            },
          });
        }, el);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <Section id="how-we-work" className="bg-navy">
      <SectionHeading onDark eyebrow="How We Work" title="From Inquiry to Delivery in Six Steps" sub="A transparent process — you always know where your order stands." />
      <div ref={root} className="mt-16">
        <ol data-track className="relative grid gap-10 pl-10 lg:grid-cols-6 lg:gap-4 lg:pl-0 lg:pt-10">
          {/* track + fill: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-white/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[15px] lg:h-0.5 lg:w-auto" />
          <span data-fill aria-hidden className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-gold lg:bottom-auto lg:left-0 lg:right-0 lg:top-[15px] lg:h-0.5 lg:w-auto" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative lg:pt-6 lg:text-center">
              <span
                data-dot
                className="absolute -left-10 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/25 bg-navy text-xs font-bold text-cream/60 transition-all duration-500 data-[on]:scale-110 data-[on]:border-gold data-[on]:bg-gold data-[on]:text-navy-deep lg:-top-10 lg:left-1/2 lg:-translate-x-1/2"
              >
                {i + 1}
              </span>
              <h3 className="font-display text-lg font-bold !text-cream">{s.title}</h3>
              <p className="mt-2 text-sm text-cream/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-14 text-center">
        <Button href="/how-we-work">See the Full Process</Button>
      </div>
    </Section>
  );
}
