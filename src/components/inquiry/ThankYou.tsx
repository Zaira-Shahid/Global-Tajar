"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Suspense } from "react";
import { site } from "@/data/site";
import type { InquirySummary } from "@/lib/quote-schema";
import { track } from "@/lib/analytics";
import { waInquiryLink, waLink } from "@/lib/whatsapp";

function Inner() {
  const ref = useSearchParams().get("ref");
  const [summary, setSummary] = useState<InquirySummary | null>(null);

  useEffect(() => {
    let s: InquirySummary | null = null;
    try {
      const raw = sessionStorage.getItem("gt-last-inquiry");
      if (raw) {
        const parsed = JSON.parse(raw) as InquirySummary;
        if (!ref || parsed.ref === ref) s = parsed;
      }
    } catch {
      /* storage unavailable */
    }
    setSummary(s);
    // GA4 conversion events — once per reference, and only if analytics consent was given (see lib/analytics.ts).
    const key = `gt-tracked-${ref ?? "none"}`;
    try {
      if (ref && !sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        track("quote_submit", { kind: s?.kind ?? "quote", country: s?.country, divisions: s?.divisions?.join(",") });
        if (s?.fromList) track("inquiry_list_submit", { items: s.fromList });
        if (s?.kind === "catalogue") track("catalogue_download", { via: "request" });
      }
    } catch {
      /* ignore */
    }
  }, [ref]);

  const wa = summary ? waInquiryLink(summary) : waLink();

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center px-5 py-16 text-center md:py-24">
      <svg viewBox="0 0 52 52" width="96" height="96" aria-hidden className="animate-[pop-in_.6s_var(--ease-premium)_both]">
        <circle cx="26" cy="26" r="24" fill="none" stroke="#C8A24A" strokeWidth="3" />
        <path d="M15 27l8 8 14-16" fill="none" stroke="#0F2A44" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" className="animate-[draw-check_.7s_.35s_ease-out_both] motion-reduce:animate-none" />
      </svg>
      <h1 className="mt-8 font-display text-4xl font-bold md:text-5xl">Thank you{summary ? `, ${summary.name.split(" ")[0]}` : ""}!</h1>
      <p className="mt-4 text-lg text-ink/75">
        We have received your request{ref ? <> (reference <strong className="text-navy">{ref}</strong>)</> : ""}. Our export team will reply within <strong>24 hours</strong>, and a confirmation is on its way to your inbox.
      </p>

      <div className="mt-10 w-full rounded-[14px] border-2 border-whatsapp/50 bg-white p-6 text-left shadow-sm">
        <h2 className="font-display text-xl font-bold">Want a faster reply?</h2>
        <p className="mt-2 text-sm text-ink/75">Also send your request on WhatsApp — the details are already filled in for you. {site.hours}.</p>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-navy-deep hover:brightness-110"
        >
          <MessageCircle size={18} aria-hidden /> Also send on WhatsApp
        </a>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        <Link href="/leather" className="rounded-full border border-navy/30 px-5 py-2.5 text-navy hover:bg-navy hover:text-cream">Leather Goods</Link>
        <Link href="/rice" className="rounded-full border border-navy/30 px-5 py-2.5 text-navy hover:bg-navy hover:text-cream">Premium Rice</Link>
        <Link href="/salt" className="rounded-full border border-navy/30 px-5 py-2.5 text-navy hover:bg-navy hover:text-cream">Pink Himalayan Salt</Link>
      </div>
    </div>
  );
}

export function ThankYou() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <Inner />
    </Suspense>
  );
}
