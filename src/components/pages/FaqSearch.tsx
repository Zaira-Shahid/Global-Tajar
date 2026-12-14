"use client";
import { useId, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { FaqGroup } from "@/data/faq";

export function FaqSearch({ groups }: { groups: FaqGroup[] }) {
  const uid = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const needle = q.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, items: g.items.filter((i) => !needle || (i.q + " " + i.a).toLowerCase().includes(needle)) }))
        .filter((g) => g.items.length),
    [groups, needle],
  );
  const total = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative">
        <label htmlFor={`${uid}-search`} className="sr-only">Search the FAQ</label>
        <Search size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" />
        <input id={`${uid}-search`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions — e.g. MOQ, samples, payment" className="w-full rounded-full border border-black/25 bg-white py-3.5 pl-11 pr-4 text-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/60" />
      </div>
      <p className="mt-3 text-sm text-ink/70" aria-live="polite">{needle ? `${total} ${total === 1 ? "answer" : "answers"} found` : `${total} questions`}</p>

      {filtered.length === 0 && <p className="mt-8 rounded-[14px] bg-white p-8 text-center text-ink/75 shadow-sm">No matching questions. Try another word, or ask our team directly.</p>}

      {filtered.map((g, gi) => (
        <section key={g.group} className="mt-10" aria-labelledby={`${uid}-g${gi}`}>
          <h2 id={`${uid}-g${gi}`} className="font-display text-2xl font-bold">{g.group}</h2>
          <div className="mt-4 divide-y divide-black/10 rounded-[14px] border border-black/10 bg-white">
            {g.items.map((it, ii) => {
              const id = `${uid}-g${gi}-q${ii}`; // ids must not contain spaces (aria-labelledby is a space-separated list)
              const isOpen = open === it.q || (!!needle && filtered.length > 0 && total <= 3);
              return (
                <div key={it.q}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`${id}-p`} id={`${id}-h`} onClick={() => setOpen(open === it.q ? null : it.q)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold text-navy">
                      {it.q}
                      <ChevronDown aria-hidden className={`shrink-0 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink/80">{it.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
