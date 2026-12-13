import { gt, shop } from "@/lib/images";
import { leatherStyles } from "./leather";
import { leatherCategories } from "./leather-categories";
import { ceo, team } from "./team";

export const galleryCategories = ["Leather", "Rice", "Salt", "Team", "Trade shows", "Shipping"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryItem = { id: string; src: string; full: string; alt: string; category: GalleryCategory; caption: string; ratio: "square" | "tall" | "wide" };

// Real photos only. "Trade shows" and "Shipping" have no photos yet.
// TODO(client-photo): factory, warehouse, loading, trade-show and shipping photos/videos (brief §16).
const leather: GalleryItem[] = leatherCategories.flatMap((c, ci) =>
  leatherStyles
    .filter((s) => s.category === c.slug)
    .slice(0, 3)
    .map((s, i) => {
      const f = s.colours[0].images[Math.min(1, s.colours[0].images.length - 1)] ?? s.colours[0].images[0];
      return {
        id: `leather-${s.slug}`,
        src: shop(f, 700),
        full: shop(f, 1600),
        alt: s.name,
        category: "Leather" as const,
        caption: `${s.name} — ${c.name}`,
        ratio: (["square", "tall", "wide"] as const)[(ci + i) % 3],
      };
    }),
);

const photo = (id: string, file: string, alt: string, category: GalleryCategory, ratio: GalleryItem["ratio"]): GalleryItem => ({ id, src: gt(file), full: gt(file), alt, category, caption: alt, ratio });

export const galleryItems: GalleryItem[] = [
  ...leather,
  photo("rice-1", "r1.jpg", "Super Kernel Basmati rice", "Rice", "square"),
  photo("rice-2", "r2.jpg", "IRRI long-grain white rice in a jute bag", "Rice", "tall"),
  photo("rice-3", "r3.jpg", "1121 Basmati rice grains", "Rice", "square"),
  photo("salt-1", "salt.webp", "Pink Himalayan salt in wooden bowls", "Salt", "wide"),
  photo("salt-2", "s1.webp", "Fine pink salt and rock salt chunks", "Salt", "square"),
  photo("salt-3", "s2.webp", "Black, white and pink Himalayan salts", "Salt", "square"),
  photo("salt-4", "s3.avif", "Coarse pink salt crystals", "Salt", "square"),
  photo("team-0", ceo.photo.split("/").pop()!, `${ceo.name}, ${ceo.title}`, "Team", "tall"),
  ...team.map((m, i) => photo(`team-${i + 1}`, m.photo.split("/").pop()!, `${m.name}, ${m.title}`, "Team", "tall" as const)),
];
