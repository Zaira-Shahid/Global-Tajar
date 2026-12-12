"use client";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/lib/use-scrolled";

export function BackToTop() {
  const show = useScrolled(700);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-20 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold shadow-lg transition-all duration-300 hover:bg-navy-deep md:bottom-6 md:left-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={20} aria-hidden />
    </button>
  );
}
