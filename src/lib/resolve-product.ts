import { getStyle } from "@/data/leather";
import { getRice } from "@/data/rice";
import { getSaltCategory } from "@/data/salt";
import type { QuoteValues } from "@/lib/quote-schema";

type Division = QuoteValues["divisions"][number];
export type ResolvedProduct = { name: string; division: Division; path?: string };

/** Turns a ?product=slug from a "Get a Quote" button into a name + division (server only). */
export function resolveProduct(slug: string): ResolvedProduct | null {
  const l = getStyle(slug);
  if (l) return { name: l.name, division: "Leather Goods", path: `/leather/${l.category}/${l.slug}` };
  const r = getRice(slug);
  if (r) return { name: r.name, division: "Premium Rice", path: `/rice/${r.slug}` };
  const s = getSaltCategory(slug);
  if (s) return { name: s.name, division: "Pink Himalayan Salt", path: `/salt/${s.slug}` };
  if (slug === "pink-himalayan-salt") return { name: "Pink Himalayan Salt", division: "Pink Himalayan Salt" };
  return null;
}

export const divisionFromParam = (v?: string): Division | undefined =>
  v === "leather" ? "Leather Goods" : v === "rice" ? "Premium Rice" : v === "salt" ? "Pink Himalayan Salt" : undefined;
