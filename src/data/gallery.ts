import { gt, local, shop } from "@/lib/images";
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
    photo("rice-1", local("rice-basmati-grains"), "Long-grain rice", "Rice", "wide"),
    photo("rice-2", local("rice-white-on-mat"), "White rice on a woven mat", "Rice", "square"),
    photo("rice-3", local("paddy-closeup"), "Rice paddy", "Rice", "square"),
    photo("salt-0", local("khewra-mine-lake"), "Khewra Salt Mine", "Salt", "wide"),
    photo("salt-1", local("salt-pink-jar"), "Pink salt crystals in a jar", "Salt", "square"),
    photo("salt-5", local("khewra-mine-walls"), "Salt walls in the Khewra mine", "Salt", "square"),
    photo("salt-2", gt("s1.webp"), "Fine pink salt and rock salt chunks", "Salt", "square"),
    photo("salt-3", gt("s2.webp"), "Black, white and pink Himalayan salts", "Salt", "square"),
    photo("salt-4", gt("s3.avif"), "Coarse pink salt crystals", "Salt", "square"),
    photo("team-0", ceo.photo, `${ceo.name}, ${ceo.title}`, "Team", "tall"),
    ...team.map((m, i) => photo(`team-${i + 1}`, m.photo, `${m.name}, ${m.title}`, "Team", "tall")),
  ];
}
