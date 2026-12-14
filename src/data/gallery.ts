import { gt, shop } from "@/lib/images";
import type { LeatherStyle } from "./leather";
import type { LeatherCategory } from "./leather-categories";
import type { TeamMember } from "./team";
import type { GalleryCategory, GalleryItem } from "./gallery-types";

// Real photos only. "Trade shows" and "Shipping" have no photos yet.
// TODO(client-photo): factory, warehouse, loading, trade-show and shipping photos/videos (brief §16).
const photo = (id: string, src: string, alt: string, category: GalleryCategory, ratio: GalleryItem["ratio"]): GalleryItem => ({ id, src, full: src, alt, category, caption: alt, ratio });

/** Builds the gallery from whatever products and team the site currently has (local data or CMS). */
export function buildGallery(styles: LeatherStyle[], categories: LeatherCategory[], ceo: { name: string; title: string; photo: string }, team: TeamMember[]): GalleryItem[] {
  const leather: GalleryItem[] = categories.flatMap((c, ci) =>
    styles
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
  return [
    ...leather,
    photo("rice-1", gt("r1.jpg"), "Super Kernel Basmati rice", "Rice", "square"),
    photo("rice-2", gt("r2.jpg"), "IRRI long-grain white rice in a jute bag", "Rice", "tall"),
    photo("rice-3", gt("r3.jpg"), "1121 Basmati rice grains", "Rice", "square"),
    photo("salt-1", gt("salt.webp"), "Pink Himalayan salt in wooden bowls", "Salt", "wide"),
    photo("salt-2", gt("s1.webp"), "Fine pink salt and rock salt chunks", "Salt", "square"),
    photo("salt-3", gt("s2.webp"), "Black, white and pink Himalayan salts", "Salt", "square"),
    photo("salt-4", gt("s3.avif"), "Coarse pink salt crystals", "Salt", "square"),
    photo("team-0", ceo.photo, `${ceo.name}, ${ceo.title}`, "Team", "tall"),
    ...team.map((m, i) => photo(`team-${i + 1}`, m.photo, `${m.name}, ${m.title}`, "Team", "tall")),
  ];
}
