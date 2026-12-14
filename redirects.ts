// 301 redirects (plan Phase 10): old globaltajar.com pages, old hidesleather.com Shopify URLs, and www → apex.
import styles from "./src/data/leather.json";

type Redirect = {
  source: string;
  destination: string;
  statusCode: 301;
  has?: { type: "host"; value: string }[];
};
const r = (source: string, destination: string, has?: Redirect["has"]): Redirect => ({ source, destination, statusCode: 301, ...(has ? { has } : {}) });
const host = (value: string): Redirect["has"] => [{ type: "host", value }];

const oldSite: [string, string][] = [
  ["index", "/"],
  ["about", "/about"],
  ["products", "/products"],
  ["how-we-work", "/how-we-work"],
  ["leadership", "/leadership"],
  ["why-us", "/about#why-us"],
  ["blog", "/blog"],
  ["contact", "/contact"],
];

// Old Shopify collection handles → new categories
const collections: Record<string, string> = {
  duffles: "travel-bags", "toiletry-bags": "travel-bags", "travel-accessories": "travel-bags",
  backpacks: "backpacks", "full-grain-leather-backpacks": "backpacks",
  "briefcases-and-messengers": "business-office", "leather-messenger-bags": "business-office", briefcase: "business-office", "leather-satchels": "business-office", portfolios: "business-office",
  totes: "womens-bags", handbags: "womens-bags", "full-grain-leather-handbags": "womens-bags", "makeup-bags": "womens-bags", "women-bags": "womens-bags",
  "fanny-packs": "small-leather-goods", wallets: "small-leather-goods", "men-wallets": "small-leather-goods", "women-wallets": "small-leather-goods", "full-grain-leather-wallets-for-women": "small-leather-goods",
  "belts-1": "belts-gloves", gloves: "belts-gloves", "gloves-1": "belts-gloves",
  jackets: "leather-jackets", "men-jackets": "leather-jackets", "women-jackets": "leather-jackets",
  "corporate-gifts": "corporate-gift-sets", "gift-sets-for-travel": "corporate-gift-sets", "gift-sets-for-him": "corporate-gift-sets", "gifts-for-her": "corporate-gift-sets",
};

const products = styles.flatMap((s) => s.colours.flatMap((c) => c.oldHandles.map((h) => [h, `/leather/${s.category}/${s.slug}`] as const)));

export const redirects: Redirect[] = [
  // Current static site
  ...oldSite.flatMap(([page, to]) => [r(`/pages/${page}.html`, to), r(`/${page}.html`, to)]),

  // Old leather shop (also covers locale prefixes such as /en-intl/products/…)
  ...products.flatMap(([handle, to]) => [
    r(`/products/${handle}`, to),
    r(`/collections/:collection/products/${handle}`, to),
    r(`/:locale(en-[a-z]+)/products/${handle}`, to),
  ]),
  ...Object.entries(collections).map(([c, cat]) => r(`/collections/${c}`, `/leather/${cat}`)),
  r("/collections/:path*", "/leather"),

  // Domains (apply once the DNS of these hosts points at this project)
  r("/", "https://globaltajar.com/leather", host("hidesleather.com")),
  r("/", "https://globaltajar.com/leather", host("www.hidesleather.com")),
  r("/:path*", "https://globaltajar.com/:path*", host("www.globaltajar.com")),
];
