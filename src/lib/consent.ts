export type Consent = "accepted" | "declined" | null;
export const CONSENT_KEY = "gt-cookie-consent";
export const CONSENT_EVENT = "gt-consent-change";

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(v: Exclude<Consent, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* storage blocked — ignore */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
