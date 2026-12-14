// Launch QA over every page in the sitemap: no prices/cart, no placeholder data, correct WhatsApp / phone / email links.
//   npm run build && npm start      then in another terminal:   npm run qa -- http://localhost:3000
const B = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const sitemap = await (await fetch(`${B}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
paths.push("/inquiry-list", "/thank-you", "/contact?request=samples", "/studio");

const BANNED = /(\$\s?\d|€\s?\d|£\s?\d|\bPKR\b|\bRs\.?\s?\d|add to cart|\bbuy now\b|\bshopping cart\b|\bsale\b|\bdiscount\b|\d% off|\bwarranty\b|free shipping)/i;
const PLACEHOLDER = /(Office #|XXX|\[University|lorem ipsum|TODO)/;
const fails = [];
const wa = new Set();
let links = 0;

for (const p of paths) {
  const res = await fetch(B + p);
  if (res.status !== 200) fails.push(`${p}: HTTP ${res.status}`);
  const html = await res.text();
  if (p === "/studio") continue;
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const b = text.match(BANNED);
  if (b) fails.push(`${p}: retail/price wording "${b[0]}" …${text.slice(Math.max(0, b.index - 40), b.index + 40)}…`);
  const ph = text.match(PLACEHOLDER);
  if (ph) fails.push(`${p}: placeholder "${ph[0]}"`);
  for (const [, raw] of html.matchAll(/href="([^"]*)"/g)) {
    const href = raw.replace(/&amp;/g, "&");
    links++;
    if (href === "#" || href === "") fails.push(`${p}: empty link`);
    else if (href.startsWith("https://wa.me/")) {
      if (href.startsWith("https://wa.me/?text=")) continue; // article share button
      wa.add(href);
      if (!/^https:\/\/wa\.me\/923132920292(\?|$)/.test(href)) fails.push(`${p}: wrong WhatsApp number ${href.slice(0, 60)}`);
    } else if (href.startsWith("tel:") && href !== "tel:+923132920292") fails.push(`${p}: wrong phone ${href}`);
    else if (href.startsWith("mailto:") && !/^mailto:(info|sales)@globaltajar\.com/.test(href)) fails.push(`${p}: wrong email ${href}`);
  }
}

// product WhatsApp messages carry name + URL (brief §11.3)
const productPages = paths.filter((p) => /^\/(leather\/[^/]+\/[^/]+|rice\/[^/]+|salt\/[^/]+)$/.test(p));
let good = 0;
for (const p of productPages) {
  const html = await (await fetch(B + p)).text();
  const msgs = [...html.matchAll(/href="(https:\/\/wa\.me\/923132920292\?text=[^"]*)"/g)].map((m) => decodeURIComponent(m[1].split("text=")[1]));
  if (msgs.some((m) => /I am interested in: .+ \((Leather|Rice|Salt)\)\. Page: https?:\/\/\S+. Please share price, MOQ and lead time\./.test(m) && m.includes(p))) good++;
  else fails.push(`${p}: product WhatsApp message missing name/URL`);
}

console.log(`${paths.length} pages · ${links} links · ${wa.size} distinct WhatsApp messages · product messages ${good}/${productPages.length}`);
if (fails.length) {
  console.log(`${fails.length} problem(s):`);
  for (const f of fails.slice(0, 40)) console.log("  -", f);
  process.exit(1);
}
console.log("QA passed: no prices/cart/retail wording, no placeholders, all contact links correct.");
