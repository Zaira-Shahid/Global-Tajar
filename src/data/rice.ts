import { local } from "@/lib/images";

// Fields per brief §7. `null` renders as "On request" until the client supplies the figure.
// TODO(client-confirm): everything below except the facts verified on the current site is a typical export spec.
// Verified on globaltajar.com: Super Kernel 8.3 mm+ (SGS certified) · 1121 Sella cooks to 22 mm · IRRI-6 at 5% / 25%
// broken, MOQ 10 MT · Basmati MOQ 5 MT.
// TODO(client-photo): variety photos are illustrative (brief wants grain close-up, cooked rice, bag).
export type RiceSpec = {
  grainLength: string | null;
  moisture: string | null;
  broken: string | null;
  purity: string | null;
  polish: string | null;
  cropYear: string | null;
  packing: string;
  container20: string | null;
  container40: string | null;
  moq: string;
};

export type RiceVariety = {
  slug: string;
  name: string;
  tagline: string;
  image: string | null; // null → labelled placeholder
  types: string[];
  /** Product-page copy built only from verified site facts + the brief. */
  description: string;
  /** Shown as a tab on the home page. */
  home: boolean;
  spec: RiceSpec;
  /** Set when the CMS provides its own wholesale box values. */
  b2b?: { leadTime?: string; sample?: boolean; customisation?: string[]; packaging?: string[] };
};

export const ricePacking = {
  retail: ["1 kg", "2 kg", "5 kg", "10 kg"],
  bulk: ["25 kg PP bags", "50 kg PP bags", "25 / 50 kg jute bags"],
  other: ["Private-label printed bags"],
};
const packing = "1 / 2 / 5 / 10 kg retail · 25 / 50 kg PP & jute";

export const riceVarieties: RiceVariety[] = [
  {
    slug: "super-kernel-basmati",
    name: "Super Kernel Basmati",
    tagline: "Extra-long aged grains with exceptional aroma.",
    image: local("rice-white-on-mat"),
    types: ["White (steam)", "Sella — golden & creamy", "Brown"],
    description: "Extra-long aged Basmati with a grain length of 8.3 mm and above and exceptional aroma, SGS certified. Available as white (steam), sella (parboiled, golden and creamy) and brown. Milled, sorted and packed to international food-grade standards for global retail and food service.",
    home: true,
    spec: { grainLength: "8.3 mm+ (SGS certified)", moisture: "12% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "1121-basmati",
    name: "1121 Basmati",
    tagline: "Elongates to 22 mm on cooking — a Gulf and EU favourite.",
    image: local("rice-basmati-grains"),
    types: ["Steam", "White sella", "Golden sella"],
    description: "Parboiled 1121 Basmati elongates to 22 mm on cooking and is a Gulf and EU market favourite. Available as steam, white sella and golden sella, milled and sorted to international standards.",
    home: true,
    spec: { grainLength: "8.3 mm+ raw · up to 22 mm cooked (Sella)", moisture: "12.5% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "1509-basmati",
    name: "1509 Basmati",
    tagline: "Early-maturing Basmati in steam and sella finishes.",
    image: local("paddy-closeup"),
    types: ["Steam", "Sella"],
    description: "1509 Basmati is available in steam and sella finishes, milled and sorted for export. Full specifications are confirmed on quotation.",
    home: true,
    spec: { grainLength: "8.3 mm+", moisture: "12.5% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "pk-386",
    name: "PK-386",
    tagline: "Non-Basmati long grain for volume and food-service buyers.",
    image: local("paddy-in-hand"),
    types: ["White", "Sella"],
    description: "PK-386 is a non-Basmati long-grain rice available as white and sella, suited to volume and food-service buyers. Full specifications are confirmed on quotation.",
    home: false,
    spec: { grainLength: null, moisture: null, broken: null, purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "irri-6-irri-9",
    name: "IRRI-6 / IRRI-9",
    tagline: "Long-grain white and parboiled — the volume workhorse.",
    image: local("rice-long-white"),
    types: ["Long grain white", "Parboiled"],
    description: "Food-service grade long-grain rice in white and parboiled forms. IRRI-6 is available with 5% or 25% brokens, with a minimum order of 10 metric tons.",
    home: true,
    spec: { grainLength: "Long grain", moisture: "14% max", broken: "5% or 25%", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "10 MT" },
  },
  {
    slug: "broken-rice",
    name: "Broken Rice",
    tagline: "100%, 25% and 5% broken grades for industry and feed.",
    image: local("rice-broken"),
    types: ["100% broken", "25% broken", "5% broken"],
    description: "Broken rice in 100%, 25% and 5% broken grades for industrial, food-processing and feed buyers. Specifications are confirmed on quotation.",
    home: true,
    spec: { grainLength: "Broken kernels", moisture: "14% max", broken: "100% · 25% · 5% grades", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },

  {
    slug: "sahal-kainat-1121-steam",
    name: "Sahal Kainat 1121 Steam Basmati",
    tagline: "Retail-branded Kainat 1121 Steam Basmati.",
    image: local("sahal-kainat-1121", "jpeg"),
    types: ["Steam Basmati"],
    description: "Sahal retail-branded Kainat 1121 Steam Basmati rice. Contact us for available pack sizes and export specifications.",
    home: true,
    spec: {
      grainLength: null,
      moisture: null,
      broken: null,
      purity: null,
      polish: null,
      cropYear: null,
      packing: "Retail pack — details on request",
      container20: null,
      container40: null,
      moq: "On request",
    },
  },
  {
    slug: "sahal-triple-steam-sella",
    name: "Sahal Kainat 1121 Triple Steam Sella",
    tagline: "Retail-branded Triple Steam Sella rice.",
    image: local("sahal-triple-steam-sella", "jpeg"),
    types: ["Triple Steam Sella"],
    description: "Sahal retail-branded Kainat 1121 Triple Steam Sella rice. Contact us for available pack sizes and export specifications.",
    home: true,
    spec: {
      grainLength: null,
      moisture: null,
      broken: null,
      purity: null,
      polish: null,
      cropYear: null,
      packing: "Retail pack — details on request",
      container20: null,
      container40: null,
      moq: "On request",
    },
  },
  {
    slug: "anmol-1121-sella",
    name: "Anmol Kainat 1121 Triple Steam Sella",
    tagline: "Anmol retail-branded Kainat 1121 rice.",
    image: local("anmol-1121-sella", "jpeg"),
    types: ["Triple Steam Sella"],
    description: "Anmol retail-branded Kainat 1121 Triple Steam Sella rice. Contact us for available pack sizes and export specifications.",
    home: true,
    spec: {
      grainLength: null,
      moisture: null,
      broken: null,
      purity: null,
      polish: null,
      cropYear: null,
      packing: "Retail pack — details on request",
      container20: null,
      container40: null,
      moq: "On request",
    },
  },
  {
    slug: "al-jannat-super-kernel",
    name: "Al Jannat Super Kernel Basmati",
    tagline: "Al Jannat retail-branded Super Kernel Basmati.",
    image: local("al-jannat-super-kernel", "jpeg"),
    types: ["Super Kernel Basmati"],
    description: "Al Jannat retail-branded Super Kernel Basmati rice. Contact us for available pack sizes and export specifications.",
    home: true,
    spec: {
      grainLength: null,
      moisture: null,
      broken: null,
      purity: null,
      polish: null,
      cropYear: null,
      packing: "Retail pack — details on request",
      container20: null,
      container40: null,
      moq: "On request",
    },
  },

];

export const homeRiceVarieties = riceVarieties.filter((v) => v.home);
export const getRice = (slug: string) => riceVarieties.find((v) => v.slug === slug);

const ON_REQUEST = "On request";
const rows = (s: RiceSpec): [string, string | null][] => [
  ["Grain length", s.grainLength],
  ["Moisture", s.moisture],
  ["Broken", s.broken],
  ["Purity", s.purity],
  ["Polish", s.polish],
  ["Crop year", s.cropYear],
  ["Packing", s.packing],
  ["Container load (20′)", s.container20],
  ["Container load (40′)", s.container40],
  ["MOQ", s.moq],
];
/** Full spec list for product pages and the comparison table. */
export const riceSpecRows = (v: RiceVariety) => rows(v.spec).map(([label, value]) => ({ label, value: value ?? ON_REQUEST }));
/** Compact list for the home-page tabs (only rows that have data). */
export const riceHomeSpecRows = (v: RiceVariety) =>
  rows(v.spec)
    .filter(([label, value]) => value && ["Grain length", "Moisture", "Broken", "Packing", "MOQ"].includes(label))
    .map(([label, value]) => ({ label, value: value as string }));

/** Shared B2B box content for rice pages. Lead time is not provided by the client yet. */
export const riceB2B = (v: RiceVariety) => ({
  moq: v.spec.moq,
  leadTime: v.b2b?.leadTime || "Confirmed on quotation",
  sample: v.b2b?.sample ?? true,
  customisation: v.b2b?.customisation?.length ? v.b2b.customisation : ["Private-label printed bags", "Custom pack sizes"],
  packaging: v.b2b?.packaging?.length ? v.b2b.packaging : ["Retail packs: 1 / 2 / 5 / 10 kg", "PP bags: 25 / 50 kg", "Jute bags: 25 / 50 kg"],
});