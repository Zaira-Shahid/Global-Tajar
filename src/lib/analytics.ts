import { readConsent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * GA4 event. Does nothing unless the visitor accepted cookies AND NEXT_PUBLIC_GA_ID is set (see Analytics.tsx),
 * so nothing is queued or sent before consent.
 */
export function track(event: string, params?: Record<string, unknown>) {
  try {
    if (!process.env.NEXT_PUBLIC_GA_ID || readConsent() !== "accepted") return;
    window.dataLayer = window.dataLayer || [];
    // gtag.js only understands the `arguments` object in dataLayer (not a plain array)
    window.gtag =
      window.gtag ||
      function () {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
    window.gtag("event", event, params);
  } catch {
    /* analytics must never break the page */
  }
}
