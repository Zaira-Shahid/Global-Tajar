"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { riceHomeSpecRows, type RiceVariety } from "@/data/rice";

export function RiceShowcase({ varieties: riceVarieties }: { varieties: RiceVariety[] }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const v = riceVarieties[i];

  const onKey = (e: React.KeyboardEvent) => {
    const n = riceVarieties.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section id="rice" className="bg-[#eef1e6]">
      <div data-division="rice">
        <SectionHeading eyebrow="Premium Rice" title="Export-Grade Basmati & Long Grain" sub="Milled, sortex-cleaned and packed for global retail and food service. MOQ from 5 MT." />

        <div role="tablist" aria-label="Rice varieties" onKeyDown={onKey} className="mt-10 flex gap-2 overflow-x-auto pb-2 md:justify-center">
          {riceVarieties.map((r, idx) => (
            <button
              key={r.slug}
              ref={(el) => {
                tabs.current[idx] = el;
              }}
              role="tab"
              id={`rice-tab-${idx}`}
              aria-selected={idx === i}
              aria-controls="rice-panel"
              tabIndex={idx === i ? 0 : -1}
              onClick={() => setI(idx)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                idx === i ? "border-rice bg-rice text-white" : "border-rice/50 text-[#3f5a24] hover:bg-rice/10"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div id="rice-panel" role="tabpanel" aria-labelledby={`rice-tab-${i}`} className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-14">
          {/* All images stay mounted and cross-fade by opacity */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
            {riceVarieties.map((r, idx) => (
              <div key={r.slug} aria-hidden={idx !== i} className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}>
                {r.image ? (
                  <Image src={r.image} alt={`${r.name} rice`} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
                ) : (
                  /* TODO(client-photo): real photo for this variety */
                  <Placeholder label={r.name} division="rice" />
                )}
              </div>
            ))}
          </div>

          <div>
            <div key={v.slug} className="animate-[spec-in_0.4s_var(--ease-premium)_both]">
              <h3 className="font-display text-3xl font-bold">{v.name}</h3>
              <p className="mt-2 text-ink/70">{v.tagline}</p>
              <dl className="mt-6 divide-y divide-rice/20 rounded-[14px] bg-white px-5 shadow-sm">
                {riceHomeSpecRows(v).map((s, n) => (
                  <div
                    key={s.label}
                    className="grid animate-[spec-in_0.4s_var(--ease-premium)_both] grid-cols-[8rem_1fr] gap-3 py-3.5 text-sm"
                    style={{ animationDelay: `${0.05 + n * 0.06}s` }}
                  >
                    <dt className="font-semibold text-rice">{s.label}</dt>
                    <dd className="text-ink/85">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-3 text-xs text-ink/70">Indicative specifications — final specs are confirmed on quotation.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/contact?product=${v.slug}`}>Get a Quote</Button>
              <Button href="/rice" variant="navy-outline">
                Explore Rice
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
