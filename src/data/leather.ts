import raw from "./leather.json";
import { leatherCategories } from "./leather-categories";

export type LeatherColour = { name: string; oldHandles: string[]; images: string[] };
export type B2B = {
  moq: string;
  leadTime: string;
  sample: boolean;
  customisation: string[];
  packaging: string[];
};
export type LeatherStyle = {
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  /** Category slugs the style appears in (primary + corporate-gift-sets when tagged). */
  categories: string[];
  gender: ("Men" | "Women")[];
  uses: string[];
  material: string;
  capacity?: string;
  description: string;
  short: string;
  sizes: string[];
  options: Record<string, string[]>;
  bestseller: boolean;
  publishedAt: string;
  colours: LeatherColour[];
  b2b: B2B;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

// TODO(client-confirm): MOQ 100 pcs/style is from the current site FAQ (other pages quote 15–100); lead time is not
// confirmed. Both are shown as "to be confirmed" on product pages until the client signs off. Never show a price.
export const b2bDefaults: B2B = {
  moq: "100 pcs per style (to be confirmed)",
  leadTime: "30–45 days (to be confirmed)",
  sample: true,
  customisation: ["Logo embossing / debossing", "Custom colours", "Lining", "Hardware", "Labels & barcodes", "Custom packaging"],
  packaging: ["Standard export carton", "Branded / private-label packaging", "Retail-ready gift packaging"],
};

type Raw = Omit<LeatherStyle, "b2b" | "gender"> & { gender: string[] };
export const leatherStyles: LeatherStyle[] = (raw as unknown as Raw[]).map((s) => ({
  ...s,
  gender: s.gender as LeatherStyle["gender"],
  b2b: b2bDefaults,
}));

export const getStyle = (slug: string) => leatherStyles.find((s) => s.slug === slug);
// `list` lets the CMS-backed pages (lib/content.ts) reuse these helpers with their own data.
export const stylesInCategory = (cat: string, sub?: string, list: LeatherStyle[] = leatherStyles) =>
  list.filter((s) => s.categories.includes(cat) && (!sub || s.subcategory === sub));
export const categoryCount = (cat: string, list: LeatherStyle[] = leatherStyles) => stylesInCategory(cat, undefined, list).length;

/** First photo of the first colour, as a path for shop(). */
export const coverImage = (s: LeatherStyle) => s.colours[0]?.images[0] ?? "";
export const categoryCover = (cat: string, list: LeatherStyle[] = leatherStyles, categories = leatherCategories) => {
  const c = categories.find((x) => x.slug === cat);
  const s = c && (list.find((x) => x.slug === c.coverStyle) ?? stylesInCategory(cat, undefined, list)[0]);
  return s ? coverImage(s) : "";
};
export const styleUrl = (s: Pick<LeatherStyle, "category" | "slug">) => `/leather/${s.category}/${s.slug}`;

/** old hidesleather.com handle → new URL (used for the Phase 10 301 redirects). */
export const oldHandleRedirects: Record<string, string> = Object.fromEntries(
  leatherStyles.flatMap((s) => s.colours.flatMap((c) => c.oldHandles.map((h) => [h, styleUrl(s)] as const))),
);

export const allCategorySlugs = leatherCategories.map((c) => c.slug);
