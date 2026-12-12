import { shop } from "@/lib/images";

export type FeaturedLeather = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  hover: string;
  colours: string[];
};

// Real files from the old hidesleather.com catalogue (hover image = 2nd photo of the same style).
// Full catalogue arrives in Phase 3 (scripts/fetch-leather.mjs).
const f = (
  slug: string,
  name: string,
  category: string,
  categorySlug: string,
  image: string,
  hover: string,
  colours: string[],
): FeaturedLeather => ({
  slug,
  name,
  category,
  categorySlug,
  image: shop(image, 900),
  hover: shop(hover, 900),
  colours,
});

export const featuredLeather: FeaturedLeather[] = [
  f("traveler-45l-leather-duffle", "Traveler 45L Leather Duffle", "Travel Bags", "travel-bags", "MAR07429_1_1_-min_1_1.jpg", "traveler-45l-leather-duffle-221858_1.jpg", ["Saddle Brown", "Black", "Antique Brown"]),
  f("tourist-50l-leather-duffle", "Tourist 50L Leather Duffle", "Travel Bags", "travel-bags", "DSC04018_1_-min_1.jpg", "tourist-50l-leather-duffle-526871_1.jpg", ["Saddle Brown", "Black", "Antique Brown"]),
  f("leather-backpack-rucksack", "Leather Backpack Rucksack", "Backpacks", "backpacks", "leather-backpack-rucksack-734188.jpg", "leather-backpack-rucksack-656140.jpg", ["Saddle Brown", "Black"]),
  f("kelly-leather-backpack", "Kelly Leather Backpack", "Backpacks", "backpacks", "Hides-175_1_3ef535af-762f-4f9f-8612-45daeeeae869.jpg", "Hides-174_5524ee36-7103-42aa-a38d-f520156cb5d9.jpg", ["Tan", "Black", "Blue", "Red", "Saddle"]),
  f("complete-leather-briefcase", "Complete Leather Briefcase", "Business & Office", "business-office", "complete-leather-briefcase-17-212200_abbdbc49-bdb5-42f8-9b37-4673e61cb0ec.jpg", "complete-leather-briefcase-17-773036_38bee8f3-a362-4d1e-96a7-d86b2c15e0e2.jpg", ["Antique Brown", "Black", "Saddle Brown"]),
  f("slim-leather-briefcase-17", "Slim Leather Briefcase 17\"", "Business & Office", "business-office", "MGP1114-Editcopy_3_1.jpg", "slim-leather-briefcase-449915_1.jpg", ["Serena Brown", "Black", "Dark Brown"]),
  f("adam-messenger-bag", "Adam Messenger Bag", "Business & Office", "business-office", "adam-messenger-bag-01_9c5edb0c-e520-4628-acee-2a248e1ca64d.jpg", "adam-messenger-bag-276434.jpg", ["Saddle Brown", "Antique Brown"]),
  f("crossbody-leather-tote", "Crossbody Leather Tote", "Women's Bags", "womens-bags", "crossbody-leather-tote-393078.jpg", "crossbody-leather-tote-287430.jpg", ["Saddle Brown", "Black", "Saddle Dark"]),
  f("saddle-brown-mini-tote", "Saddle Brown Mini Tote", "Women's Bags", "womens-bags", "Saddlebrownmini_white_6.jpg", "Saddlebrownmini_white_1.jpg", ["Saddle Brown"]),
  f("nexus-woven-leather-belt-bag", "Nexus Woven Leather Belt Bag", "Small Leather Goods", "small-leather-goods", "06e96c7b-5dc3-4cb0-9bf5-0c6ffcacf9f5_11ef75a9-f3ff-4cbf-ad10-31bb7d0b2d3d_1.jpg", "belt_bag-Side-RAW-1-min.jpg", ["Saddle Brown", "Woven Black", "Woven Black / Red Lining"]),
  f("zip-up-leather-padfolio", "Zip Up Leather Padfolio", "Business & Office", "business-office", "mainimage_1_8e97f82d-1357-4d09-b2c6-3b2845ee67fa.jpg", "Untitled-1_1fccd13c-6cc5-45fa-9489-cffbd17c8035_1.jpg", ["Saddle Brown", "Black"]),
  f("removable-hood-leather-jacket", "Removable Hood Leather Jacket", "Leather Jackets", "leather-jackets", "removable-hood-leather-jacket-943457_1.png", "removable-hood-leather-jacket-213338_1.png", ["Cognac", "Black"]),
];

/** Swatch colours for the dots. Unknown names fall back to a neutral tan. */
export const colourHex: Record<string, string> = {
  "saddle brown": "#8b4a1f",
  saddle: "#8b4a1f",
  "saddle dark": "#5f3416",
  "antique brown": "#5a3a22",
  "dark brown": "#3b2415",
  "serena brown": "#7a5236",
  black: "#141414",
  "woven black": "#1c1c1c",
  "woven black / red lining": "#1c1c1c",
  tan: "#c9996a",
  blue: "#2c4a7a",
  red: "#9d2a2a",
  cognac: "#9a4e1c",
  hazelnut: "#a0693b",
  bordeaux: "#5c1a2b",
};
