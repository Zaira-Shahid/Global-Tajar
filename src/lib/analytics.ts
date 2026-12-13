declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 event — a no-op unless the visitor accepted cookies and NEXT_PUBLIC_GA_ID is set (see Analytics.tsx). */
export function track(event: string, params?: Record<string, unknown>) {
  try {
    window.gtag?.("event", event, params);
  } catch {
    /* analytics must never break the page */
  }
}
