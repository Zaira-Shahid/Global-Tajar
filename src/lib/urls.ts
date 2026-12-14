/** Public site origin. Set NEXT_PUBLIC_SITE_URL in production (e.g. https://globaltajar.com). */
export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "https://globaltajar.com").replace(/\/$/, "");

/** Absolute URL for sharing (WhatsApp, JSON-LD, sitemap). */
export const absUrl = (path = "") => `${siteUrl()}${path}`;
