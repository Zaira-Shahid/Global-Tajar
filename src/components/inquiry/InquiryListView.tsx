"use client";
import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { useInquiry } from "@/lib/inquiry-store";
import { useInquiryItems } from "@/lib/use-inquiry-items";
import { InquiryItems } from "./InquiryItems";
import { QuoteForm } from "./QuoteForm";

export function InquiryListView({ siteKey }: { siteKey?: string }) {
  const { items, hydrated } = useInquiryItems();
  const clear = useInquiry((s) => s.clear);

  if (!hydrated) return <div className="h-64 animate-pulse rounded-[14px] bg-black/5" aria-hidden />;
  if (!items.length)
    return (
      <div className="mx-auto max-w-xl rounded-[14px] bg-white p-10 text-center shadow-sm">
        <ClipboardList size={40} aria-hidden className="mx-auto text-gold" />
        <h2 className="mt-4 font-display text-2xl font-bold">Your inquiry list is empty</h2>
        <p className="mt-2 text-ink/75">Use “Add to Inquiry List” on any product to request one quote for several items.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            ["/leather", "Leather Goods"],
            ["/rice", "Premium Rice"],
            ["/salt", "Pink Himalayan Salt"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full border border-navy/30 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
              {label}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/70">
          Or <Link href="/contact" className="font-semibold text-navy underline">send a general quote request</Link>.
        </p>
      </div>
    );

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[380px_1fr]">
      <section aria-label="Items in your inquiry list" className="rounded-[14px] bg-white p-5 shadow-sm lg:sticky lg:top-32">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">
            {items.length} {items.length === 1 ? "item" : "items"}
          </h2>
          <button type="button" onClick={clear} className="text-sm font-medium text-ink/70 underline hover:text-navy">
            Clear list
          </button>
        </div>
        <InquiryItems items={items} />
        <p className="mt-2 text-xs text-ink/70">Quantities start at each product’s minimum order — adjust as needed.</p>
      </section>
      <section aria-label="Quote request form" className="rounded-[14px] bg-white p-6 shadow-sm md:p-8">
        <h2 className="font-display text-2xl font-bold">Submit as one quote request</h2>
        <p className="mb-6 mt-1 text-sm text-ink/75">Your products are filled in below — add your details and we will reply within 24 hours.</p>
        <QuoteForm siteKey={siteKey} />
      </section>
    </div>
  );
}
