
import { local } from "@/lib/images";
import type { B2B } from "@/data/leather";

export type HoneyProduct = {
  slug: string;
  name: string;
  tagline: string;
  image: string | null;
  types: string[];
  description: string;
  home: boolean;
  specs: {
    source: string;
    colour: string;
    taste: string;
    texture: string;
    packing: string;
    moq: string;
  };
  b2b: B2B;
};

const b2bDefaults: B2B = {
  moq: "On request",
  leadTime: "Confirmed on quotation",
  sample: true,
  customisation: [
    "Private-label branding",
    "Custom labels",
    "Custom pack sizes",
  ],
  packaging: [
    "Retail jars and bottles",
    "Bulk food-grade containers",
    "Export packaging on request",
  ],
};

const packing = "Available options confirmed on request";

export const honeyProducts: HoneyProduct[] = [
  {
    slug: "sidr-honey",
    name: "Sidr (Beri) Honey",
    tagline: "A distinctive honey variety associated with Sidr blossoms.",
    image: local("sidr-honey"),
    types: ["Sidr", "Beri"],
    description:
      "Sidr honey is a recognised floral honey variety. Product origin, harvest details and laboratory specifications can be confirmed with the supplier.",
    home: true,
    specs: {
      source: "Sidr blossoms",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
  {
    slug: "acacia-honey",
    name: "Acacia (Palosa) Honey",
    tagline: "A floral honey variety associated with Acacia blossoms.",
    image: local("acacia-honey"),
    types: ["Acacia", "Palosa"],
    description:
      "Acacia honey is a floral variety. Its colour, taste, origin and available specifications can be confirmed for wholesale orders.",
    home: true,
    specs: {
      source: "Acacia blossoms",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
  {
    slug: "wildflower-honey",
    name: "Wildflower Honey",
    tagline: "A floral honey variety produced from different wildflowers.",
    image: local("wildflower-honey"),
    types: ["Wildflower"],
    description:
      "Wildflower honey comes from nectar collected from different wildflower sources. Floral composition and product specifications depend on the harvest.",
    home: true,
    specs: {
      source: "Mixed wildflowers",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
  {
    slug: "wild-forest-honey",
    name: "Wild Forest Honey",
    tagline: "A honey variety associated with diverse forest flora.",
    image: local("wild-forest-honey"),
    types: ["Wild Forest"],
    description:
      "Wild forest honey is a floral honey variety collected from different forest flowering sources. Exact floral composition and origin require supplier confirmation.",
    home: true,
    specs: {
      source: "Forest flora",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
  {
    slug: "orange-blossom-honey",
    name: "Orange Blossom Honey",
    tagline: "A floral honey variety associated with orange blossoms.",
    image: local("orange-blossom-honey"),
    types: ["Orange Blossom"],
    description:
      "Orange blossom honey is associated with nectar from citrus blossoms. Specific origin and available product specifications can be confirmed with the supplier.",
    home: true,
    specs: {
      source: "Orange blossoms",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
  {
    slug: "mountain-honey",
    name: "Mountain Honey",
    tagline: "A honey variety associated with mountain-region flora.",
    image: local("mountain-honey"),
    types: ["Mountain"],
    description:
      "Mountain honey is associated with flowering plants found in mountain environments. Exact region, floral source and specifications require supplier confirmation.",
    home: true,
    specs: {
      source: "Mountain-region flora",
      colour: "On request",
      taste: "On request",
      texture: "On request",
      packing,
      moq: "On request",
    },
    b2b: b2bDefaults,
  },
];

export const getHoney = (slug: string) =>
  honeyProducts.find((product) => product.slug === slug);

export const homeHoneyProducts = honeyProducts.filter(
  (product) => product.home,
);

export const honeySpecRows = (product: HoneyProduct) => [
  { label: "Floral source", value: product.specs.source },
  { label: "Colour", value: product.specs.colour },
  { label: "Taste", value: product.specs.taste },
  { label: "Texture", value: product.specs.texture },
  { label: "Packing", value: product.specs.packing },
  { label: "MOQ", value: product.specs.moq },
];

export const honeyB2B = (product: HoneyProduct) => product.b2b;
