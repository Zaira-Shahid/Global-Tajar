"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const choices = [
  { label: "Leather Goods", division: "Leather Goods" },
  { label: "Premium Rice", division: "Premium Rice" },
  { label: "Pink Himalayan Salt", division: "Pink Himalayan Salt" },
];

export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with our export team"
          className="absolute bottom-16 right-0 w-72 origin-bottom-right animate-[fab-in_.3s_var(--ease-premium)] rounded-[14px] bg-white p-4 shadow-[var(--shadow-card)]"
        >
          <p className="font-display text-base font-bold text-navy">Chat with our export team</p>
          <p className="mt-1 text-xs text-ink/65">Which division are you sourcing from?</p>
          <ul className="mt-3 space-y-2">
            {choices.map((c) => (
              <li key={c.label}>
                <a
                  href={waLink(undefined, c.division)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-navy-deep transition hover:brightness-110"
                >
                  {c.label}
                  <MessageCircle size={16} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        aria-label={open ? "Close WhatsApp menu" : "Chat on WhatsApp"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-navy-deep shadow-lg transition hover:scale-105"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp/50 motion-reduce:hidden" />
        {open ? <X size={26} aria-hidden className="relative" /> : <MessageCircle size={26} aria-hidden className="relative" />}
      </button>
    </div>
  );
}
