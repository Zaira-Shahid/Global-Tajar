import { gt } from "@/lib/images";

// Categories per brief §8. MOQ: general 1 MT; lamps 500 pcs; retail jars 2,000 units (current site).
// TODO(client-confirm): mesh sizes other than Fine (0.3–0.5 mm) and Coarse (2–5 mm) come from the brief as "Medium /
// Granules / Chunks" with no figures — shown as "On request" until supplied.
// TODO(client-photo): lamps, cooking blocks, bath & spa, animal lick, industrial have no photo yet.
export type SaltCategory = {
  slug: string;
  name: string;
  blurb: string;
  image: string | null;
  products: string[];
  moq: string;
};

export const saltCategories: SaltCategory[] = [
  {
    slug: "edible-pink-salt",
    name: "Edible Pink Salt",
    blurb: "Culinary Himalayan salt from fine to coarse, in bulk, retail jars and grinder bottles.",
    image: gt("salt.webp"),
    products: ["Fine (0.3–0.5 mm)", "Medium", "Coarse (2–5 mm)", "Granules", "Chunks", "Grinder bottles"],
    moq: "1 MT (retail jars: 2,000 units)",
  },
  {
    slug: "black-white-himalayan",
    name: "Black & White Himalayan Salt",
    blurb: "Kala namak (black salt) and white Himalayan salt for culinary use.",
    image: gt("s2.webp"),
    products: ["Kala namak (black)", "White Himalayan salt"],
    moq: "1 MT",
  },
  {
    slug: "lamps-decor",
    name: "Salt Lamps & Décor",
    blurb: "Natural and hand-carved Himalayan salt lamps and candle holders.",
    image: null,
    products: ["Natural lamps", "Carved / shaped lamps", "USB lamps", "Candle holders"],
    moq: "500 pcs",
  },
  {
    slug: "cooking-blocks",
    name: "Cooking Salt Blocks",
    blurb: "Plates, slabs and bowls for cooking and serving.",
    image: null,
    products: ["Cooking / serving plates", "Slabs", "Bowls", "Shot glasses"],
    moq: "On request",
  },
  {
    slug: "bath-spa",
    name: "Bath & Spa Salt",
    blurb: "Bath salt, massage stones and salt tiles for spa and wellness brands.",
    image: null,
    products: ["Bath salt", "Massage stones", "Salt tiles / bricks"],
    moq: "On request",
  },
  {
    slug: "animal-lick",
    name: "Animal Lick Salt",
    blurb: "Mineral lick blocks and rocks, with rope on request.",
    image: null,
    products: ["Lick blocks", "Lick rocks with rope"],
    moq: "On request",
  },
  {
    slug: "industrial-salt",
    name: "Industrial Salt",
    blurb: "Bulk salt for de-icing, water softening and industry.",
    image: null,
    products: ["De-icing", "Water softening", "Industrial grades"],
    moq: "1 MT",
  },
];
export const getSaltCategory = (slug: string) => saltCategories.find((c) => c.slug === slug);

/** Grades & mesh sizes table (/salt). */
export const saltGrades = [
  { grade: "Fine", size: "0.3 – 0.5 mm", use: "Table salt, retail jars, grinders" },
  { grade: "Medium", size: null, use: "Culinary and packing" },
  { grade: "Coarse", size: "2 – 5 mm", use: "Grinders, brining, bath" },
  { grade: "Granules", size: null, use: "Culinary and industry" },
  { grade: "Chunks", size: null, use: "Cooking, décor, bath" },
];

// Home-page masonry tiles. `category` links to a real /salt/[category]. Captions describe the photo shown
// (the live-site filenames don't match the plan's captions: s2 = mixed black/white/pink salts, s3 = pink crystals in a bowl).
export type SaltTile = {
  category: string;
  name: string;
  caption: string;
  image: string | null;
  aspect: "aspect-square" | "aspect-[4/5]" | "aspect-[4/3]";
};
export const saltTiles: SaltTile[] = [
  { category: "edible-pink-salt", name: "Edible Pink Salt", caption: "Fine to coarse · 0.3 – 5 mm", image: gt("salt.webp"), aspect: "aspect-[4/5]" },
  { category: "lamps-decor", name: "Lamps & Décor", caption: "Natural, carved & USB lamps", image: null, aspect: "aspect-square" },
  { category: "black-white-himalayan", name: "Black & White Himalayan", caption: "Culinary salts in mixed grades", image: gt("s2.webp"), aspect: "aspect-square" },
  { category: "cooking-blocks", name: "Cooking Blocks", caption: "Plates, slabs & bowls", image: null, aspect: "aspect-[4/3]" },
  { category: "edible-pink-salt", name: "Fine Grade & Rock Chunks", caption: "Bulk grades for packers", image: gt("s1.webp"), aspect: "aspect-[4/3]" },
  { category: "bath-spa", name: "Bath & Spa", caption: "Bath salt, massage stones, tiles", image: null, aspect: "aspect-[4/5]" },
  { category: "edible-pink-salt", name: "Coarse Pink Crystals", caption: "Culinary & bath grades", image: gt("s3.avif"), aspect: "aspect-square" },
  { category: "animal-lick", name: "Animal Lick", caption: "Mineral salt blocks", image: null, aspect: "aspect-[4/3]" },
];
