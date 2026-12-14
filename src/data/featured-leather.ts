import { shop } from "@/lib/images";
import { getStyle, type LeatherStyle } from "./leather";
import { categoryBySlug } from "./leather-categories";

export type FeaturedLeather = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  hover: string;
  colours: string[];
};

// Home-page picks (plan §Phase 2 #4). Each entry points at a real style in leather.json; the lead photo and hover
// photo are specific files from that style so the carousel keeps its curated look.
const picks: { slug: string; image: string; hover: string; name?: string }[] = [
  { slug: "traveler-45l-leather-duffle", image: "MAR07429_1_1_-min_1_1.jpg", hover: "traveler-45l-leather-duffle-221858_1.jpg" },
  { slug: "tourist-50l-leather-duffle", image: "DSC04018_1_-min_1.jpg", hover: "tourist-50l-leather-duffle-526871_1.jpg" },
  { slug: "leather-backpack-rucksack", image: "leather-backpack-rucksack-734188.jpg", hover: "leather-backpack-rucksack-656140.jpg" },
  { slug: "kelly-leather-backpack", image: "Hides-175_1_3ef535af-762f-4f9f-8612-45daeeeae869.jpg", hover: "Hides-174_5524ee36-7103-42aa-a38d-f520156cb5d9.jpg" },
  { slug: "complete-leather-briefcase", image: "complete-leather-briefcase-17-212200_abbdbc49-bdb5-42f8-9b37-4673e61cb0ec.jpg", hover: "complete-leather-briefcase-17-773036_38bee8f3-a362-4d1e-96a7-d86b2c15e0e2.jpg" },
  { slug: "slim-leather-briefcase-17", image: "MGP1114-Editcopy_3_1.jpg", hover: "slim-leather-briefcase-449915_1.jpg" },
  { slug: "adam-messenger-bag", image: "adam-messenger-bag-01_9c5edb0c-e520-4628-acee-2a248e1ca64d.jpg", hover: "adam-messenger-bag-276434.jpg" },
  { slug: "crossbody-leather-tote", image: "crossbody-leather-tote-393078.jpg", hover: "crossbody-leather-tote-287430.jpg" },
  { slug: "mini-tote", name: "Saddle Brown Mini Tote", image: "Saddlebrownmini_white_6.jpg", hover: "Saddlebrownmini_white_1.jpg" },
  { slug: "nexus-woven-leather-belt-bag", image: "06e96c7b-5dc3-4cb0-9bf5-0c6ffcacf9f5_11ef75a9-f3ff-4cbf-ad10-31bb7d0b2d3d_1.jpg", hover: "belt_bag-Side-RAW-1-min.jpg" },
  { slug: "zip-up-leather-padfolio", image: "mainimage_1_8e97f82d-1357-4d09-b2c6-3b2845ee67fa.jpg", hover: "Untitled-1_1fccd13c-6cc5-45fa-9489-cffbd17c8035_1.jpg" },
  { slug: "removable-hood-leather-jacket", image: "removable-hood-leather-jacket-943457_1.png", hover: "removable-hood-leather-jacket-213338_1.png" },
];

/** Card data for one home-page pick (also used with CMS data — see lib/content.ts). */
export function toFeatured(s: LeatherStyle, p: { image?: string; hover?: string; name?: string }, categoryName?: string): FeaturedLeather {
  const first = s.colours[0];
  return {
    slug: s.slug,
    name: p.name ?? s.name,
    category: categoryName ?? categoryBySlug(s.category)?.name ?? s.category,
    categorySlug: s.category,
    image: shop(p.image || first.images[0], 900),
    hover: shop(p.hover || first.images[1] || first.images[0], 900),
    colours: s.colours.map((c) => c.name).filter((c) => c !== "Standard"),
  };
}

export const featuredPicks = picks;
export const featuredLeather: FeaturedLeather[] = picks.map((p) => {
  const s = getStyle(p.slug);
  if (!s) throw new Error(`featured-leather: unknown style "${p.slug}"`);
  return toFeatured(s, p);
});
