// Pulls the full hidesleather Shopify catalogue and writes the RAW grouped data to scripts/.cache/raw-leather.json.
// `node scripts/build-leather.mjs` then maps it to src/data/leather.json.
// NEVER import price, compare_at_price, inventory or reviews — only titles, option names, tags, collections and image URLs.
import fs from "node:fs/promises";

const BASE = "https://hidesleather.com";
const j = (u) => fetch(BASE + u).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${r.status} ${u}`))));

const all = [];
for (let p = 1; p < 10; p++) {
  const { products } = await j(`/products.json?limit=250&page=${p}`);
  if (!products.length) break;
  all.push(...products);
}
const real = all.filter((p) => !p.title.includes("🎁") && !p.handle.includes("freegift"));

const COLLECTIONS = [
  "duffles", "toiletry-bags", "travel-accessories", "backpacks", "full-grain-leather-backpacks",
  "briefcases-and-messengers", "leather-messenger-bags", "briefcase", "leather-satchels", "portfolios", "totes",
  "handbags", "full-grain-leather-handbags", "makeup-bags", "fanny-packs", "wallets", "men-wallets", "women-wallets",
  "full-grain-leather-wallets-for-women", "belts-1", "gloves", "gloves-1", "jackets", "men-jackets", "women-jackets",
  "corporate-gifts", "gift-sets-for-travel", "gift-sets-for-him", "gifts-for-her", "men", "women", "men-bags",
  "women-bags", "bestsellers",
];
const member = {};
const missing = [];
for (const c of COLLECTIONS) {
  try {
    const { products = [] } = await j(`/collections/${c}/products.json?limit=250`);
    for (const p of products) (member[p.handle] ??= []).push(c);
  } catch {
    missing.push(c);
  }
}

const out = real.map((p) => ({
  handle: p.handle,
  title: p.title,
  type: p.product_type,
  publishedAt: p.published_at,
  tags: p.tags,
  bodyHtml: p.body_html ?? "",
  options: p.options.map((o) => ({ name: o.name, values: o.values })),
  collections: member[p.handle] ?? [],
  images: p.images.map((i) => i.src.split("?")[0]),
}));

await fs.mkdir("scripts/.cache", { recursive: true });
await fs.writeFile("scripts/.cache/raw-leather.json", JSON.stringify(out, null, 1));
console.log(`${all.length} published → ${real.length} real products (gift clones skipped). Missing collections: ${missing.join(", ") || "none"}`);
