import { shop } from "@/lib/images";
import { featuredLeather } from "@/data/featured-leather";
import { colourFamily } from "@/data/colours";
import { categoryBySlug } from "@/data/leather-categories";
import type { LeatherStyle } from "@/data/leather";
import type { FeaturedLeather } from "@/data/featured-leather";

/** Serializable card data for listings (server → client). */
export type LeatherCard = FeaturedLeather & {
  subcategory: string;
  gender: string[];
  uses: string[];
  material: string;
  families: string[];
  publishedAt: string;
  featured: boolean;
  order: number;
};

const featuredSlugs = new Set(featuredLeather.map((f) => f.slug));

export function toCard(s: LeatherStyle, order = 0, categoryName?: string): LeatherCard {
  const first = s.colours[0];
  const colours = s.colours.map((c) => c.name).filter((c) => c !== "Standard");
  return {
    slug: s.slug,
    name: s.name,
    category: categoryName ?? categoryBySlug(s.category)?.name ?? s.category,
    categorySlug: s.category,
    image: shop(first.images[0], 800),
    hover: shop(first.images[1] ?? first.images[0], 800),
    colours,
    subcategory: s.subcategory,
    gender: s.gender,
    uses: s.uses,
    material: s.material,
    families: [...new Set(s.colours.map((c) => colourFamily(c.name)).filter((x): x is string => !!x))],
    publishedAt: s.publishedAt,
    featured: featuredSlugs.has(s.slug) || s.bestseller || !!s.featured,
    order,
  };
}
