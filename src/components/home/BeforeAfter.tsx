"use client";
import { useState } from "react";
import Image from "next/image";

/** Drag (or use the keyboard on the hidden range input) to compare plain vs. branded. */
export function BeforeAfter({ src, alt }: { src: string; alt: string }) {
  const [pos, setPos] = useState(30);
  return (
    <div dir="ltr" className="relative aspect-[3/2] select-none overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-card)]">
      {/* Plain (left) */}
      <Image src={src} alt={`${alt} — plain, unbranded`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-4" />
      {/* Branded (right), revealed from the divider */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden>
        <div className="absolute inset-0 bg-white" />
        <Image src={src} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-4" />
        {/* TODO(client-photo): replace this illustrative mock with a real branded sample photo. */}
        <div className="absolute left-[50%] top-[60%] -translate-x-1/2 -translate-y-1/2 rounded-sm border border-[#5a3a22]/50 px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.25em] bg-black/10 text-[#24140a] [text-shadow:0_1px_0_rgba(255,255,255,.35)] shadow-[inset_0_1px_3px_rgba(0,0,0,.45)] sm:text-xs md:text-sm">
          Your Logo
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-navy-deep/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream">Plain</span>
      <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-deep">Your brand (illustrative)</span>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-navy-deep shadow-lg">↔</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare plain and branded product"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
