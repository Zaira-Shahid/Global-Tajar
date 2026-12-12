"use client";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

/** Smooth scrolling (Lenis) — started when the browser is idle, skipped for reduced motion. */
export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
      destroy = () => lenis.destroy();
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(() => void start());
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);
  return <>{children}</>;
}
