import { site } from "@/data/site";
import type { InquirySummary } from "@/lib/quote-schema";

/** Brief §11.3 — "Hello Global Tajar, I am interested in: [Product] ([Division]). Page: [URL]. Please share price, MOQ and lead time." */
export const waLink = (product?: string, division?: string, url?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    product
      ? `Hello Global Tajar, I am interested in: ${product} (${division}). Page: ${url}. Please share price, MOQ and lead time.`
      : `Hello Global Tajar, I would like to discuss an export order${division ? ` for ${division}` : ""}.`,
  )}`;

/** "Also send on WhatsApp" after a form submit — carries the details that were just emailed (brief §11.2). */
export const waInquiryLink = (s: InquirySummary) => {
  const what = s.kind === "quote" ? "a quote request" : s.kind === "samples" ? "a sample request" : s.kind === "catalogue" ? "a catalogue request" : "a spec sheet request";
  const lines = [
    `Hello Global Tajar, I just sent ${what} on your website (ref ${s.ref}).`,
    `Name: ${s.name}`,
    `Company: ${s.company}`,
    `Country: ${s.country}`,
    s.divisions?.length ? `Division: ${s.divisions.join(", ")}` : "",
    s.products ? `Products:\n${s.products}` : "",
    s.quantity ? `Quantity: ${s.quantity}` : "",
    "Please share price, MOQ and lead time.",
  ].filter(Boolean);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
};
