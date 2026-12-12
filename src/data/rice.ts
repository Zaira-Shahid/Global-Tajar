import { gt } from "@/lib/images";

export type RiceVariety = {
  slug: string;
  name: string;
  tagline: string;
  image: string | null; // null → labelled placeholder
  specs: { label: string; value: string }[];
};

// TODO(client-confirm): all figures are typical export specs; replace with the client's confirmed
// specifications. Verified from the current site: Super Kernel 8.3 mm+ (SGS), 1121 Sella cooks to 22 mm,
// IRRI-6 at 5%/25% broken with 10 MT MOQ, Basmati MOQ 5 MT.
// TODO(client-photo): 1509 and Broken Rice have no photo yet.
const packing = "25 / 50 kg PP or jute; 1 – 10 kg retail packs";

export const riceVarieties: RiceVariety[] = [
  {
    slug: "super-kernel-basmati",
    name: "Super Kernel Basmati",
    tagline: "Extra-long aged grains — white steam, golden sella or brown.",
    image: gt("r1.jpg"),
    specs: [
      { label: "Grain length", value: "8.3 mm+ (SGS certified)" },
      { label: "Moisture", value: "12% max" },
      { label: "Broken", value: "2% max" },
      { label: "Packing", value: packing },
      { label: "MOQ", value: "5 MT" },
    ],
  },
  {
    slug: "1121-basmati",
    name: "1121 Basmati",
    tagline: "Steam, white sella and golden sella — elongates to 22 mm cooked.",
    image: gt("r3.jpg"),
    specs: [
      { label: "Grain length", value: "8.3 mm+ raw · up to 22 mm cooked (Sella)" },
      { label: "Moisture", value: "12.5% max" },
      { label: "Broken", value: "2% max" },
      { label: "Packing", value: packing },
      { label: "MOQ", value: "5 MT" },
    ],
  },
  {
    slug: "1509-basmati",
    name: "1509 Basmati",
    tagline: "Early-maturing Basmati in steam and sella finishes.",
    image: null,
    specs: [
      { label: "Grain length", value: "8.3 mm+" },
      { label: "Moisture", value: "12.5% max" },
      { label: "Broken", value: "2% max" },
      { label: "Packing", value: packing },
      { label: "MOQ", value: "5 MT" },
    ],
  },
  {
    slug: "irri-6-irri-9",
    name: "IRRI-6 / IRRI-9",
    tagline: "Long-grain white and parboiled — the volume workhorse.",
    image: gt("r2.jpg"),
    specs: [
      { label: "Grain", value: "Long grain, white or parboiled" },
      { label: "Broken", value: "5% or 25%" },
      { label: "Moisture", value: "14% max" },
      { label: "Packing", value: packing },
      { label: "MOQ", value: "10 MT" },
    ],
  },
  {
    slug: "broken-rice",
    name: "Broken Rice",
    tagline: "100%, 25% and 5% broken grades for industry and feed.",
    image: null,
    specs: [
      { label: "Grades", value: "100% · 25% · 5% broken" },
      { label: "Moisture", value: "14% max" },
      { label: "Purity", value: "Clean, sortex-processed" },
      { label: "Packing", value: packing },
      { label: "MOQ", value: "On request" },
    ],
  },
];
