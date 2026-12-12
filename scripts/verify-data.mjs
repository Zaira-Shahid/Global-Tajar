// Sanity checks for the migrated catalogue. Run: node --experimental-strip-types scripts/verify-data.mjs
import fs from "node:fs";
import { leatherCategories } from "../src/data/leather-categories.ts";

const data = JSON.parse(fs.readFileSync("src/data/leather.json", "utf8"));
const nav = fs.readFileSync("src/data/nav.ts", "utf8");
const fail = [];
const ok = (cond, msg) => cond || fail.push(msg);

const catSlugs = leatherCategories.map((c) => c.slug);
const navSlugs = [...nav.matchAll(/href: "\/leather\/([a-z-]+)"/g)].map((m) => m[1]);
ok(navSlugs.every((s) => catSlugs.includes(s)) && catSlugs.every((s) => navSlugs.includes(s)), `nav ↔ categories mismatch: ${navSlugs}`);

const variants = data.reduce((n, s) => n + s.colours.length, 0);
ok(data.length >= 74 && data.length <= 76, `styles ${data.length}`);
ok(variants >= 160 && variants <= 162, `variants ${variants}`);
ok(new Set(data.map((s) => s.slug)).size === data.length, "duplicate style slugs");

for (const c of leatherCategories) {
  const styles = data.filter((s) => s.categories.includes(c.slug));
  ok(styles.length > 0, `empty category ${c.slug}`);
  ok(data.some((s) => s.slug === c.coverStyle), `missing coverStyle ${c.coverStyle}`);
  for (const sub of c.subcategories) ok(data.some((s) => s.categories.includes(c.slug) && s.subcategory === sub.slug) || c.slug === "corporate-gift-sets", `empty subcategory ${c.slug}/${sub.slug}`);
}
for (const s of data) {
  ok(catSlugs.includes(s.category), `${s.slug}: bad category`);
  ok(s.colours.length && s.colours.every((c) => c.images.length), `${s.slug}: colour without images`);
  ok(s.gender.length >= 1 && s.uses.length >= 1, `${s.slug}: missing gender/uses`);
  const text = JSON.stringify([s.description, s.short, s.name]);
  ok(!/\$\s?\d|warrant|lifetime|free shipping|top-rated|\bHides\b|Canada|discount|% off/i.test(text), `${s.slug}: retail text leaked`);
  const keys = Object.keys(s);
  ok(!keys.some((k) => /price|compare|inventory|review|stock/i.test(k)), `${s.slug}: forbidden key`);
}
const featured = fs.readFileSync("src/data/featured-leather.ts", "utf8");
for (const m of featured.matchAll(/slug: "([a-z0-9-]+)", (?:name: "[^"]+", )?image/g)) ok(data.some((s) => s.slug === m[1]), `featured slug missing: ${m[1]}`);

console.log(`${data.length} styles · ${variants} variants · ${data.reduce((n, s) => n + s.colours.reduce((m, c) => m + c.images.length, 0), 0)} images`);
for (const c of leatherCategories) console.log(`  ${c.name.padEnd(22)} ${data.filter((s) => s.categories.includes(c.slug)).length} styles`);
if (fail.length) {
  console.error("\nFAILED:\n - " + fail.join("\n - "));
  process.exit(1);
}
console.log("OK — all checks passed");
