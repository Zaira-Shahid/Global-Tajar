import { gt, local } from "@/lib/images";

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
  description: string;
  customisation: string[];
  packaging: string[];
};

export const saltCategories: SaltCategory[] = [
  {
    slug: "edible-pink-salt",
    name: "Edible Pink Salt",
    blurb: "Culinary Himalayan salt from fine to coarse, in bulk, retail jars and grinder bottles.",
    image: local("salt-pink-jar"),
    products: ["Fine (0.3–0.5 mm)", "Medium", "Coarse (2–5 mm)", "Granules", "Chunks", "Grinder bottles"],
    moq: "1 MT (retail jars: 2,000 units)",
    description: "Natural Himalayan pink salt for culinary use, sourced directly from the Khewra Salt Mines. Available from fine (0.3–0.5 mm) to coarse (2–5 mm), as granules and chunks, and in grinder bottles. Supplied in bulk or as retail-ready private-label jars.",
    customisation: ["Private-label jars and pouches","Custom grades on request","Grinder bottles"],
    packaging: ["Bulk: 25 kg bags or 1 MT","Retail-ready glass / PET jars (private label)","Grinder bottles"],
  },
  {
    slug: "black-white-himalayan",
    name: "Black & White Himalayan Salt",
    blurb: "Kala namak (black salt) and white Himalayan salt for culinary use.",
    image: gt("s2.webp"),
    products: ["Kala namak (black)", "White Himalayan salt"],
    moq: "1 MT",
    description: "Kala namak (black salt) and white Himalayan salt for culinary use, supplied in bulk or retail packs.",
    customisation: ["Private-label retail packs","Custom grades on request"],
    packaging: ["Bulk bags","Retail packs"],
  },
  {
    slug: "lamps-decor",
    name: "Salt Lamps & Décor",
    blurb: "Natural and hand-carved Himalayan salt lamps and candle holders.",
    image: local("salt-lamps"),
    products: ["Natural lamps", "Carved / shaped lamps", "USB lamps", "Candle holders"],
    moq: "500 pcs",
    description: "Natural and hand-carved Himalayan salt lamps, USB lamps and candle holders for retail and wholesale. Minimum order 500 pieces.",
    customisation: ["Sizes and shapes on request","Branded gift packaging"],
    packaging: ["Export cartons","Custom branded packaging on request"],
  },
  {
    slug: "cooking-blocks",
    name: "Cooking Salt Blocks",
    blurb: "Plates, slabs and bowls for cooking and serving.",
    image: local("khewra-salt-bricks"),
    products: ["Cooking / serving plates", "Slabs", "Bowls", "Shot glasses"],
    moq: "On request",
    description: "Cooking and serving plates, slabs, bowls and shot glasses cut from Himalayan salt.",
    customisation: ["Sizes and shapes on request","Branded gift packaging"],
    packaging: ["Export cartons","Custom branded packaging on request"],
  },
  {
    slug: "bath-spa",
    name: "Bath & Spa Salt",
    blurb: "Bath salt, massage stones and salt tiles for spa and wellness brands.",
    image: local("salt-spa"),
    products: ["Bath salt", "Massage stones", "Salt tiles / bricks"],
    moq: "On request",
    description: "Bath salt, massage stones and salt tiles or bricks for spa and wellness brands.",
    customisation: ["Private-label packs","Custom grades on request"],
    packaging: ["Export cartons","Custom branded packaging on request"],
  },
  {
    slug: "animal-lick",
    name: "Animal Lick Salt",
    blurb: "Mineral lick blocks and rocks, with rope on request.",
    image: local("salt-lick"),
    products: ["Lick blocks", "Lick rocks with rope"],
    moq: "On request",
    description: "Mineral salt lick blocks and rocks for livestock, with rope on request.",
    customisation: ["Custom block sizes on request"],
    packaging: ["Export cartons","Custom branded packaging on request"],
  },
  {
    slug: "industrial-salt",
    name: "Industrial Salt",
    blurb: "Bulk salt for de-icing, water softening and industry.",
    image: local("khewra-tunnel"),
    products: ["De-icing", "Water softening", "Industrial grades"],
    moq: "1 MT",
    description: "Bulk salt for de-icing, water softening and industrial use. Minimum order 1 metric ton.",
    customisation: ["Custom grades on request"],
    packaging: ["Bulk bags","Bulk loading"],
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
  { category: "edible-pink-salt", name: "Edible Pink Salt", caption: "Fine to coarse · 0.3 – 5 mm", image: local("salt-pink-jar"), aspect: "aspect-[4/5]" },
  { category: "lamps-decor", name: "Lamps & Décor", caption: "Natural, carved & USB lamps", image: local("salt-lamps"), aspect: "aspect-square" },
  { category: "black-white-himalayan", name: "Black & White Himalayan", caption: "Culinary salts in mixed grades", image: gt("s2.webp"), aspect: "aspect-square" },
  { category: "cooking-blocks", name: "Cooking Blocks", caption: "Plates, slabs & bowls", image: local("khewra-salt-bricks"), aspect: "aspect-[4/3]" },
  { category: "edible-pink-salt", name: "Fine Grade & Rock Chunks", caption: "Bulk grades for packers", image: local("salt-rock"), aspect: "aspect-[4/3]" },
  { category: "bath-spa", name: "Bath & Spa", caption: "Bath salt, massage stones, tiles", image: local("salt-spa"), aspect: "aspect-[4/5]" },
  { category: "edible-pink-salt", name: "Coarse Pink Crystals", caption: "Culinary & bath grades", image: local("salt-crystals"), aspect: "aspect-square" },
  { category: "animal-lick", name: "Animal Lick", caption: "Mineral salt blocks", image: local("salt-lick"), aspect: "aspect-[4/3]" },
];

export const saltB2B = (c: SaltCategory) => ({
  moq: c.moq,
  leadTime: "Confirmed on quotation",
  sample: true,
  customisation: c.customisation,
  packaging: c.packaging,
});
