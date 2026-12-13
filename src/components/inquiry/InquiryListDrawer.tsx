"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ClipboardList, X } from "lucide-react";
import { useInquiry } from "@/lib/inquiry-store";
import { useInquiryItems } from "@/lib/use-inquiry-items";
import { InquiryItems } from "./InquiryItems";

/** Slide-over opened from the header's Inquiry List button. */
export function InquiryListDrawer() {
  const open = useInquiry((s) => s.open);
  const setOpen = useInquiry((s) => s.setOpen);
  const clear = useInquiry((s) => s.clear);
  const { items } = useInquiryItems();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [open, setOpen]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Inquiry list">
      <div className="absolute inset-0 bg-navy-deep/60" onClick={() => setOpen(false)} />
      <aside data-lenis-prevent className="absolute inset-y-0 right-0 flex w-full max-w-md animate-[drawer-in_.35s_var(--ease-premium)] flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 p-5">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <ClipboardList size={22} aria-hidden className="text-gold" /> Inquiry list
            {items.length > 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy-deep">{items.length}</span>}
          </h2>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close inquiry list" className="rounded-full p-2 hover:bg-black/5">
            <X size={22} aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-lg font-bold text-navy">Your inquiry list is empty</p>
              <p className="mt-2 text-sm text-ink/70">Add products to request one quote for several items.</p>
              <div className="mt-6 flex flex-col gap-2">
                {[
                  ["/leather", "Browse Leather Goods"],
                  ["/rice", "Browse Premium Rice"],
                  ["/salt", "Browse Pink Himalayan Salt"],
                ].map(([href, label]) => (
                  <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-full border border-navy/30 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <InquiryItems items={items} />
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-2 border-t border-black/10 p-5">
            <Link href="/inquiry-list" onClick={() => setOpen(false)} className="flex w-full justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy-deep hover:bg-gold-soft">
              Request quote for {items.length} {items.length === 1 ? "item" : "items"}
            </Link>
            <button type="button" onClick={clear} className="w-full py-2 text-sm font-medium text-ink/70 underline hover:text-navy">
              Clear list
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
