/** Absolute URL for sharing (WhatsApp, JSON-LD). */
export const absUrl = (path = "") =>
  `${(process.env.NEXT_PUBLIC_SITE_URL ?? "https://globaltajar.com").replace(/\/$/, "")}${path}`;
