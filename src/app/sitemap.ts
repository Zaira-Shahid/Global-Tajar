import type { MetadataRoute } from "next";
import { styleUrl } from "@/data/leather";
import { getLeather, getPosts, getRiceVarieties, getSaltCategories } from "@/lib/content";
import { absUrl } from "@/lib/urls";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ styles: leatherStyles, categories: leatherCategories }, posts, riceVarieties, saltCategories] = await Promise.all([getLeather(), getPosts(), getRiceVarieties(), getSaltCategories()]);
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "weekly"),
    entry("/products", 0.9),
    entry("/leather", 0.9),
    ...leatherCategories.map((c) => entry(`/leather/${c.slug}`, 0.8)),
    ...leatherStyles.map((s) => entry(styleUrl(s), 0.6)),
    entry("/rice", 0.9),
    ...riceVarieties.map((v) => entry(`/rice/${v.slug}`, 0.7)),
    entry("/salt", 0.9),
    ...saltCategories.map((c) => entry(`/salt/${c.slug}`, 0.7)),
    entry("/about", 0.7),
    entry("/leadership", 0.6),
    entry("/how-we-work", 0.7),
    entry("/quality", 0.7),
    entry("/private-label", 0.7),
    entry("/global-reach", 0.6),
    entry("/gallery", 0.5),
    entry("/blog", 0.7, "weekly"),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.6)),
    entry("/faq", 0.6),
    entry("/contact", 0.8),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
    entry("/photo-credits", 0.1, "yearly"),
  ];
}
