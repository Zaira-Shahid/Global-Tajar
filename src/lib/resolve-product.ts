import { getLeather, getRiceVarieties, getSaltCategories } from "@/lib/content";
import type { QuoteValues } from "@/lib/quote-schema";

type Division = QuoteValues["divisions"][number];
export type ResolvedProduct = { name: string; division: Division; path?: string };

/** Turns a ?product=slug from a "Get a Quote" button into a name + division (server only). */
export async function resolveProduct(slug: string): Promise<ResolvedProduct | null> {
  const [{ styles }, rice, salt] = await Promise.all([getLeather(), getRiceVarieties(), getSaltCategories()]);
  const l = styles.find((s) => s.slug === slug);
  if (l) return { name: l.name, division: "Leather Goods", path: `/leather/${l.category}/${l.slug}` };
  const r = rice.find((v) => v.slug === slug);
  if (r) return { name: r.name, division: "Premium Rice", path: `/rice/${r.slug}` };
  const s = salt.find((c) => c.slug === slug);
  if (s) return { name: s.name, division: "Pink Himalayan Salt", path: `/salt/${s.slug}` };
  if (slug === "pink-himalayan-salt") return { name: "Pink Himalayan Salt", division: "Pink Himalayan Salt" };
  return null;
}

export const divisionFromParam = (v?: string): Division | undefined =>
  v === "leather" ? "Leather Goods" : v === "rice" ? "Premium Rice" : v === "salt" ? "Pink Himalayan Salt" : undefined;
