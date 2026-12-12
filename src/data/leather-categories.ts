export type LeatherSubcategory = { slug: string; name: string };
export type LeatherCategory = {
  slug: string;
  name: string;
  short: string;
  /** Style slug whose first photo is used as the category tile/banner image. */
  coverStyle: string;
  subcategories: LeatherSubcategory[];
};

// Structure from brief §6.1 / plan §0.3. Slugs match the nav (src/data/nav.ts).
export const leatherCategories: LeatherCategory[] = [
  {
    slug: "travel-bags",
    name: "Travel Bags",
    short: "Duffle bags, toiletry kits and travel accessories in handcrafted leather.",
    coverStyle: "traveler-45l-leather-duffle",
    subcategories: [
      { slug: "duffle-bags", name: "Duffle bags" },
      { slug: "toiletry-bags", name: "Toiletry bags" },
      { slug: "travel-accessories", name: "Travel accessories" },
    ],
  },
  {
    slug: "backpacks",
    name: "Backpacks",
    short: "Leather backpacks and rucksacks for work, travel and everyday carry.",
    coverStyle: "kelly-leather-backpack",
    subcategories: [{ slug: "leather-backpacks", name: "Leather backpacks" }],
  },
  {
    slug: "business-office",
    name: "Business & Office",
    short: "Briefcases, messenger bags, satchels, padfolios and tech sleeves for the professional.",
    coverStyle: "complete-leather-briefcase",
    subcategories: [
      { slug: "briefcases", name: "Briefcases" },
      { slug: "messenger-bags", name: "Messenger bags" },
      { slug: "satchels", name: "Satchels" },
      { slug: "padfolios-tech-sleeves", name: "Padfolios & tech sleeves" },
    ],
  },
  {
    slug: "womens-bags",
    name: "Women's Bags",
    short: "Totes, handbags, mini totes and makeup bags in full-grain leather.",
    coverStyle: "crossbody-leather-tote",
    subcategories: [
      { slug: "mini-totes", name: "Mini totes" },
      { slug: "totes-handbags", name: "Totes & handbags" },
      { slug: "makeup-bags", name: "Makeup bags" },
    ],
  },
  {
    slug: "small-leather-goods",
    name: "Small Leather Goods",
    short: "Wallets, card holders, belt bags and desk accessories.",
    coverStyle: "nexus-woven-leather-belt-bag",
    subcategories: [
      { slug: "wallets-card-holders", name: "Wallets & card holders" },
      { slug: "belt-bags", name: "Belt bags" },
      { slug: "desk-home", name: "Desk & home" },
    ],
  },
  {
    slug: "belts-gloves",
    name: "Belts & Gloves",
    short: "Leather belts and driving and winter gloves.",
    coverStyle: "heritage-leather-belt",
    subcategories: [
      { slug: "belts", name: "Belts" },
      { slug: "gloves", name: "Gloves" },
    ],
  },
  {
    slug: "leather-jackets",
    name: "Leather Jackets",
    short: "Men's and women's leather jackets, bombers and coats.",
    coverStyle: "removable-hood-leather-jacket",
    subcategories: [
      { slug: "men-jackets", name: "Men's jackets" },
      { slug: "women-jackets", name: "Women's jackets" },
    ],
  },
  {
    slug: "corporate-gift-sets",
    name: "Corporate & Gift Sets",
    short: "Gift sets and corporate-gifting bundles built from our core leather range.",
    coverStyle: "executive-traveler-gift-set",
    subcategories: [
      { slug: "gift-sets", name: "Gift sets" },
      { slug: "corporate-gifts", name: "Corporate gifts" },
    ],
  },
];

export const categoryBySlug = (slug: string) => leatherCategories.find((c) => c.slug === slug);
