"use client";
import { useState } from "react";
import Image from "next/image";
import type { TeamMember } from "@/data/team";

export function FlipCard({ m }: { m: TeamMember }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="group [perspective:1000px]">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${m.name}, ${m.title}. Press to ${flipped ? "show photo" : "read bio"}`}
        onClick={() => setFlipped((f) => !f)}
        className={`relative block aspect-[3/4] w-full rounded-[14px] text-left transition-transform duration-700 ease-[var(--ease-premium)] [transform-style:preserve-3d] motion-reduce:transition-none md:group-hover:[transform:rotateY(180deg)] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
      >
        <span className="absolute inset-0 overflow-hidden rounded-[14px] bg-navy shadow-sm [backface-visibility:hidden]">
          <Image src={m.photo} alt="" fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover object-top" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-transparent p-4 pt-12">
            <span className="block font-display text-lg font-bold text-cream">{m.name}</span>
            <span className="block text-sm text-gold">{m.title}</span>
          </span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-center gap-3 rounded-[14px] bg-navy p-6 text-cream [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-display text-xl font-bold text-gold">{m.name}</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-cream/70">{m.title}</span>
          <span className="text-sm leading-relaxed text-cream/85">{m.bio}</span>
        </span>
      </button>
    </div>
  );
}
