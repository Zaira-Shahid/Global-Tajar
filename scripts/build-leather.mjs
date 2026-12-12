// Groups the raw hidesleather products into styles (colour variants) and maps them to the new B2B categories.
// Input : scripts/.cache/raw-leather.json (from fetch-leather.mjs)
// Output: src/data/leather.json
// Rules : NO prices / stock / reviews. Retail sentences (warranty, "top-rated", free shipping…) are dropped.
//         Old brand names are rewritten to Global Tajar.
import fs from "node:fs/promises";

const raw = JSON.parse(await fs.readFile("scripts/.cache/raw-leather.json", "utf8"));

/* ---------- helpers ---------- */
const slug = (s) => s.toLowerCase().replace(/["'’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const CDN = "https://cdn.shopify.com/s/files/1/0635/8735/2821/";
// Photos reviewed and excluded: show third-party passport/bank-card branding.
const EXCLUDE_IMAGES = [/^Untitled-2_/];
const imgPath = (u) => u.replace(CDN, "").replace(/^files\//, ""); // "x.jpg" or "products/x.jpg" (see shop() in lib/images)

const strip = (h = "") =>
  h
    .replace(/<(br|\/p|\/li|\/h\d|\/div)[^>]*>/gi, ". ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .replace(/(\.\s*){2,}/g, ". ")
    .trim();

// Sentences that are retail/brand marketing and must not be carried over.
const BANNED = /warrant|lifetime|guarantee|free\b|shipping|return|refund|top-rated|best[- ]?sell|reviews?\b|customers?\b|sale\b|discount|% off|\$\s?\d|tree|gift card|exclusive|limited edition|order(?:s|ing)?\b|buy\b|purchase|in stock|hides? (?:canada|leather)|hides’|hides'/i;
const cleanDescription = (html) => {
  const sentences = strip(html).split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/);
  const kept = sentences
    .map((x) => x.trim())
    .filter((x) => x.length > 12 && !BANNED.test(x))
    .map((x) => x.replace(/\bHIDES\b|\bHides( Canada| Leather)?\b/g, "Global Tajar"));
  return kept.join(" ").replace(/\.\./g, ".").trim();
};
const shortOf = (d) => {
  const s = d.split(/(?<=[.!?])\s+/);
  let out = "";
  for (const x of s) {
    if ((out + " " + x).trim().length > 190) break;
    out = (out + " " + x).trim();
  }
  return out || d.slice(0, 190);
};

/* ---------- name → style + colour ---------- */
const STYLE_FIXES = [
  [/^Tech Leather Tote bag$/i, "Leather Tech Tote"],
  [/^Mens Racer Leather Jacket$/i, "Racer Leather Jacket"],
  [/^Distressed Leather Belt$/i, "Distressed Leather Belt 1.5in"],
];
const NAME_AS_STYLE = /^(Leather Passport Holder|Leather Tote)\s+-\s+(Snap Closure|Magnetic Closure)$/i; // not a colour
function parseTitle(title) {
  let m;
  if ((m = title.match(/^(.*) Mini Tote$/))) return { style: "Mini Tote", colour: m[1].trim() };
  if (NAME_AS_STYLE.test(title)) return { style: title.replace(/\s+-\s+/, " – "), colour: "Standard" };
  if (/^Distressed Leather Belt\s+-\s+1\.5in$/i.test(title)) return { style: "Distressed Leather Belt 1.5in", colour: "Standard" };
  const [name, colour = "Standard"] = title.split(/\s+-\s+/);
  let style = name.trim();
  for (const [re, to] of STYLE_FIXES) if (re.test(style)) style = to;
  return { style, colour: colour.trim() };
}

/* ---------- category mapping (order = plan priority) ---------- */
const RULES = [
  [/Gift Set/i, "corporate-gift-sets", "gift-sets"],
  [/Jacket|Coat|Bomber/i, "leather-jackets", null],
  [/Belt Bag/i, "small-leather-goods", "belt-bags"],
  [/\bBelt\b/i, "belts-gloves", "belts"],
  [/Gloves/i, "belts-gloves", "gloves"],
  [/Wallet/i, "small-leather-goods", "wallets-card-holders"],
  [/Key Chain|Valet Tray|Coaster/i, "small-leather-goods", "desk-home"],
  [/Toiletry|Dopp Kit/i, "travel-bags", "toiletry-bags"],
  [/Passport Holder/i, "travel-bags", "travel-accessories"],
  [/Duffle|Gym Bag/i, "travel-bags", "duffle-bags"],
  [/Backpack/i, "backpacks", "leather-backpacks"],
  [/Padfolio|Laptop Sleeve/i, "business-office", "padfolios-tech-sleeves"],
  [/Satchel/i, "business-office", "satchels"],
  [/Briefcase/i, "business-office", "briefcases"],
  [/Messenger/i, "business-office", "messenger-bags"],
  [/Mini Tote/i, "womens-bags", "mini-totes"],
  [/Makeup/i, "womens-bags", "makeup-bags"],
  [/Tote|Handbag/i, "womens-bags", "totes-handbags"],
];
const WOMEN_JACKETS = /Daisy|Sidney|Stacey|Lamb Leather Coat/i;

function categorise(name) {
  for (const [re, cat, sub] of RULES) {
    if (re.test(name)) {
      if (cat === "leather-jackets") return [cat, WOMEN_JACKETS.test(name) ? "women-jackets" : "men-jackets"];
      return [cat, sub];
    }
  }
  return [null, null];
}

/* ---------- group ---------- */
const styles = new Map();
for (const p of raw) {
  const { style, colour } = parseTitle(p.title);
  const key = slug(style);
  const s = styles.get(key) ?? { slug: key, name: style, bodies: [], collections: new Set(), sizes: [], extraOptions: {}, colours: [], publishedAt: "" };
  styles.set(key, s);
  p.collections.forEach((c) => s.collections.add(c));
  s.bodies.push(p.bodyHtml);
  if (p.publishedAt > s.publishedAt) s.publishedAt = p.publishedAt;
  for (const o of p.options) {
    if (o.name === "Size") s.sizes = [...new Set([...s.sizes, ...o.values])];
    else if (o.name !== "Title") s.extraOptions[o.name] = [...new Set([...(s.extraOptions[o.name] ?? []), ...o.values])];
  }
  const images = p.images.map(imgPath).filter((f) => !EXCLUDE_IMAGES.some((re) => re.test(f.replace(/^products\//, ""))));
  const dup = s.colours.find((c) => c.name === colour);
  if (dup) {
    dup.images = [...new Set([...dup.images, ...images])]; // e.g. two listings of the same colour
    dup.oldHandles.push(p.handle);
  } else s.colours.push({ name: colour, oldHandles: [p.handle], images });
}

/* ---------- default colour order: warm browns first, black later (drives the lead photo of each style) ---------- */
const RANK = ["saddle brown", "saddle", "brown", "dark brown", "hazelnut brown", "hazelnut", "antique brown", "serena brown", "coffee brown", "tan", "cognac", "mahogany"];
const rank = (n) => { const i = RANK.indexOf(n.toLowerCase()); return i === -1 ? (/black/i.test(n) ? 50 : 20) : i; };
for (const s of styles.values()) s.colours.sort((a, b) => rank(a.name) - rank(b.name));

/* ---------- enrich ---------- */
const MEN = /^(men|men-bags|men-jackets|men-wallets)$/;
const WOMEN = /^(women|women-bags|women-jackets|women-wallets|full-grain-leather-wallets-for-women|gifts-for-her)$/;
const out = [];
for (const s of styles.values()) {
  const cols = [...s.collections];
  const [category, subcategory] = categorise(s.name);
  if (!category) console.warn("UNMAPPED:", s.name);

  const isMen = cols.some((c) => MEN.test(c)) || /\bMens?\b|\bMen\b/.test(s.name);
  const isWomen = cols.some((c) => WOMEN.test(c)) || category === "womens-bags" || (category === "leather-jackets" && subcategory === "women-jackets") || /Daisy|Sidney|Stacey|Lamb|For Her/.test(s.name);
  // Inherently unisex product types are tagged for both filters unless the name is explicitly gendered (brief §6.1: shared items exist once, tagged for both).
  const UNISEX_SUBS = ["wallets-card-holders", "belt-bags", "desk-home", "padfolios-tech-sleeves", "travel-accessories", "toiletry-bags", "leather-backpacks", "satchels"];
  const explicit = /\bMens?\b|\bMen\b|Women|\bHer\b/.test(s.name);
  const gender = UNISEX_SUBS.includes(subcategory) && !explicit ? ["Men", "Women"] : isMen && isWomen ? ["Men", "Women"] : isMen ? ["Men"] : isWomen ? ["Women"] : ["Men", "Women"]; // Unisex = both tags

  const corporate = cols.includes("corporate-gifts") || category === "corporate-gift-sets";
  const uses = new Set();
  if (["travel-bags"].includes(category)) uses.add("Travel");
  if (category === "business-office") uses.add("Office");
  if (corporate) uses.add("Gift");
  if (!["travel-bags", "business-office", "corporate-gift-sets"].includes(category)) uses.add("Casual");
  if (!uses.size) uses.add("Casual");

  const description = cleanDescription(s.bodies.sort((a, b) => b.length - a.length)[0]);
  const text = description + " " + s.name;
  const material = /woven/i.test(s.name) ? "Woven leather" : ["leather-jackets", "belts-gloves"].includes(category) && /lamb/i.test(text) ? "Lambskin leather" : /shearling/i.test(text) ? "Shearling leather" : /full[- ]grain/i.test(text) ? "Full-grain leather" : /cowhide/i.test(text) ? "Cowhide leather" : "Leather";
  const capacity = (s.name.match(/\b(\d{2,3})L\b/) ?? [])[1];

  out.push({
    slug: s.slug,
    name: s.name,
    category,
    subcategory,
    categories: corporate && category !== "corporate-gift-sets" ? [category, "corporate-gift-sets"] : [category],
    gender,
    uses: [...uses],
    material,
    ...(capacity ? { capacity: `${capacity} L` } : {}),
    description: description || `${s.name} — handcrafted leather, made to order for wholesale and private-label buyers.`,
    short: shortOf(description) || `${s.name} — handcrafted leather, available in ${s.colours.map((c) => c.name).join(", ")}.`,
    sizes: s.sizes,
    options: s.extraOptions,
    bestseller: cols.includes("bestsellers"),
    publishedAt: s.publishedAt,
    colours: s.colours,
  });
}
out.sort((a, b) => a.name.localeCompare(b.name));
await fs.writeFile("src/data/leather.json", JSON.stringify(out, null, 1) + "\n");

const variants = out.reduce((n, s) => n + s.colours.length, 0);
const imgs = out.reduce((n, s) => n + s.colours.reduce((m, c) => m + c.images.length, 0), 0);
console.log(`${raw.length} products → ${out.length} styles, ${variants} colour variants, ${imgs} images`);
const byCat = {};
for (const s of out) for (const c of s.categories) byCat[c] = (byCat[c] ?? 0) + 1;
console.log(byCat);
