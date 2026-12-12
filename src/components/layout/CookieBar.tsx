"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readConsent, writeConsent } from "@/lib/consent";

export function CookieBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(readConsent() === null);
  }, []);
  if (!show) return null;
  const choose = (v: "accepted" | "declined") => {
    writeConsent(v);
    setShow(false);
  };
  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-[4.5rem] z-50 mx-auto max-w-3xl rounded-[14px] bg-navy-deep p-4 text-sm text-cream shadow-[var(--shadow-card)] md:bottom-4 md:flex md:items-center md:gap-6"
    >
      <p className="flex-1 text-cream/85">
        We use essential cookies to run this site and, with your consent, analytics cookies to improve it.{" "}
        <Link href="/privacy" className="text-gold underline">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2 md:mt-0">
        <button type="button" onClick={() => choose("declined")} className="rounded-full border border-cream/40 px-4 py-2 font-medium hover:bg-white/10">
          Decline
        </button>
        <button type="button" onClick={() => choose("accepted")} className="rounded-full bg-gold px-4 py-2 font-semibold text-navy-deep hover:bg-gold-soft">
          Accept
        </button>
      </div>
    </div>
  );
}
