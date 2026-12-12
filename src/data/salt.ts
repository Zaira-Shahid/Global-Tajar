import { gt } from "@/lib/images";

export type SaltTile = {
  slug: string;
  name: string;
  caption: string;
  image: string | null; // null → labelled placeholder
  aspect: "aspect-square" | "aspect-[4/5]" | "aspect-[4/3]";
};

// Note: the live-site filenames don't match the plan's captions (s2 = mixed black/white/pink salts, s3 = pink crystals in a bowl, not a jar) — descriptions below reflect the actual photos.
// TODO(client-photo): lamps, cooking blocks, bath & spa and animal lick have no photo yet.
export const saltTiles: SaltTile[] = [
  { slug: "edible-pink-salt", name: "Edible Pink Salt", caption: "Fine to coarse · 0.3 – 5 mm", image: gt("salt.webp"), aspect: "aspect-[4/5]" },
  { slug: "lamps-decor", name: "Lamps & Décor", caption: "Natural, carved & USB lamps", image: null, aspect: "aspect-square" },
  { slug: "black-white-himalayan", name: "Black & White Himalayan", caption: "Culinary salts in mixed grades", image: gt("s2.webp"), aspect: "aspect-square" },
  { slug: "cooking-blocks", name: "Cooking Blocks", caption: "Plates, slabs & bowls", image: null, aspect: "aspect-[4/3]" },
  { slug: "fine-grade", name: "Fine Grade & Rock Chunks", caption: "Bulk grades for packers", image: gt("s1.webp"), aspect: "aspect-[4/3]" },
  { slug: "bath-spa", name: "Bath & Spa", caption: "Bath salt, massage stones, tiles", image: null, aspect: "aspect-[4/5]" },
  { slug: "coarse-crystals", name: "Coarse Pink Crystals", caption: "Culinary & bath grades", image: gt("s3.avif"), aspect: "aspect-square" },
  { slug: "animal-lick", name: "Animal Lick", caption: "Mineral salt blocks", image: null, aspect: "aspect-[4/3]" },
];
