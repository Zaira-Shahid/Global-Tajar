"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export type SearchEntry = { name: string; href: string; type: string };

export function NotFoundSearch({ index }: { index: SearchEntry[] }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index.filter((e) => words.every((w) => (e.name + " " + e.type).toLowerCase().includes(w))).slice(0, 8);
  }, [q, index]);
  return (
    <div className="mx-auto mt-8 max-w-lg text-left">
      <div className="relative">
        <label htmlFor="nf-search" className="sr-only">Search products and pages</label>
        <Search size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" />
        <input id="nf-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products and pages…" autoComplete="off" className="w-full rounded-full border border-black/25 bg-white py-3.5 pl-11 pr-4 text-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/60" />
      </div>
      <div aria-live="polite">
        {q.trim() && results.length === 0 && <p className="mt-3 text-sm text-ink/70">No matches — try a different word or browse the divisions below.</p>}
        {results.length > 0 && (
          <ul className="mt-3 divide-y divide-black/10 overflow-hidden rounded-[14px] bg-white shadow-sm">
            {results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="flex items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-cream">
                  <span className="font-medium text-navy">{r.name}</span>
                  <span className="text-xs text-ink/60">{r.type}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
