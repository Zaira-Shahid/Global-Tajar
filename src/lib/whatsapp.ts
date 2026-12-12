import { site } from "@/data/site";

export const waLink = (product?: string, division?: string, url?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    product
      ? `Hello Global Tajar, I am interested in: ${product} (${division}). Page: ${url}. Please share price, MOQ and lead time.`
      : `Hello Global Tajar, I would like to discuss an export order${division ? ` for ${division}` : ""}.`,
  )}`;
