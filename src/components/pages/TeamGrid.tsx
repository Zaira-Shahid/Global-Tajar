"use client";
import { useState } from "react";
import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import type { TeamMember } from "@/data/team";
import { site } from "@/data/site";

/** Team cards (4 → 2 → 1). Hover reveals the short bio; a click opens the full profile. */
export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [open, setOpen] = useState<TeamMember | null>(null);
  return (
    <>
      <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <li key={m.slug}>
            <button
              type="button"
              onClick={() => setOpen(m)}
              aria-haspopup="dialog"
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[14px] bg-navy text-left shadow-sm"
            >
              <Image src={m.photo} alt="" fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="block font-display text-xl font-bold text-cream">{m.name}</span>
                <span className="block text-sm text-gold">{m.title}</span>
                <span className="mt-2 block max-h-0 overflow-hidden text-xs leading-relaxed text-cream/85 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-visible:max-h-32 group-focus-visible:opacity-100">{m.bio}</span>
                <span className="mt-3 inline-block text-xs font-semibold text-gold underline">View profile</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open ? `${open.name} — profile` : "Profile"}>
        {open && (
          <div className="grid md:grid-cols-[280px_1fr]">
            <div className="relative aspect-[3/4] md:h-full">
              <Image src={open.photo} alt={`${open.name}, ${open.title}`} fill sizes="(min-width:768px) 280px, 100vw" className="object-cover object-top" />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7a5f1a]">{open.title}</p>
              <h3 className="mt-1 font-display text-3xl font-bold">{open.name}</h3>
              <p className="mt-4 leading-relaxed text-ink/80">{open.fullBio}</p>
              {open.years && <p className="mt-3 text-sm text-ink/70"><strong className="text-navy">{open.years}+ years</strong> of experience</p>}
              {open.expertise.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Areas of expertise">
                  {open.expertise.map((t) => (
                    <li key={t} className="rounded-full border border-gold/60 bg-white px-3 py-1 text-xs text-navy">{t}</li>
                  ))}
                </ul>
              )}
              {open.languages.length > 0 && <p className="mt-3 text-sm text-ink/70">Languages: {open.languages.join(", ")}</p>}
              <div className="mt-6 flex flex-wrap gap-2">
                {open.linkedin && (
                  <a href={open.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">LinkedIn</a>
                )}
                <a href={`mailto:${open.email || site.email}`} className="inline-flex items-center gap-1.5 rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
                  <Mail size={16} aria-hidden /> Email
                </a>
                <a href={`https://wa.me/${open.whatsapp || site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-navy-deep hover:brightness-110">
                  <MessageCircle size={16} aria-hidden /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
