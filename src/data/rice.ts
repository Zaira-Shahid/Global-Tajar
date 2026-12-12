import { gt } from "@/lib/images";

// Fields per brief §7. `null` renders as "On request" until the client supplies the figure.
// TODO(client-confirm): everything below except the facts verified on the current site is a typical export spec.
// Verified on globaltajar.com: Super Kernel 8.3 mm+ (SGS certified) · 1121 Sella cooks to 22 mm · IRRI-6 at 5% / 25%
// broken, MOQ 10 MT · Basmati MOQ 5 MT.
// TODO(client-photo): 1509, PK-386 and Broken Rice have no photo (brief wants grain close-up, cooked rice, bag).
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
  /** Shown as a tab on the home page. */
  home: boolean;
  spec: RiceSpec;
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
    image: gt("r1.jpg"),
    types: ["White (steam)", "Sella — golden & creamy", "Brown"],
    home: true,
    spec: { grainLength: "8.3 mm+ (SGS certified)", moisture: "12% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "1121-basmati",
    name: "1121 Basmati",
    tagline: "Elongates to 22 mm on cooking — a Gulf and EU favourite.",
    image: gt("r3.jpg"),
    types: ["Steam", "White sella", "Golden sella"],
    home: true,
    spec: { grainLength: "8.3 mm+ raw · up to 22 mm cooked (Sella)", moisture: "12.5% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "1509-basmati",
    name: "1509 Basmati",
    tagline: "Early-maturing Basmati in steam and sella finishes.",
    image: null,
    types: ["Steam", "Sella"],
    home: true,
    spec: { grainLength: "8.3 mm+", moisture: "12.5% max", broken: "2% max", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "pk-386",
    name: "PK-386",
    tagline: "Non-Basmati long grain for volume and food-service buyers.",
    image: null,
    types: ["White", "Sella"],
    home: false,
    spec: { grainLength: null, moisture: null, broken: null, purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
  },
  {
    slug: "irri-6-irri-9",
    name: "IRRI-6 / IRRI-9",
    tagline: "Long-grain white and parboiled — the volume workhorse.",
    image: gt("r2.jpg"),
    types: ["Long grain white", "Parboiled"],
    home: true,
    spec: { grainLength: "Long grain", moisture: "14% max", broken: "5% or 25%", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "10 MT" },
  },
  {
    slug: "broken-rice",
    name: "Broken Rice",
    tagline: "100%, 25% and 5% broken grades for industry and feed.",
    image: null,
    types: ["100% broken", "25% broken", "5% broken"],
    home: true,
    spec: { grainLength: "Broken kernels", moisture: "14% max", broken: "100% · 25% · 5% grades", purity: null, polish: null, cropYear: null, packing, container20: null, container40: null, moq: "5 MT" },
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
