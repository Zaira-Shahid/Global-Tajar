// Exports the site's current content as Sanity NDJSON.
//   npm run cms:export                    → scripts/.cache/sanity.ndjson (photos stay as links: fast)
//   npm run cms:export -- --upload-images → Sanity downloads and hosts every photo during import
// Then: npx sanity dataset import scripts/.cache/sanity.ndjson production --replace
import fs from "node:fs";
import { leatherStyles } from "@/data/leather";
import { leatherCategories } from "@/data/leather-categories";
import { featuredPicks } from "@/data/featured-leather";
import { riceVarieties, riceB2B } from "@/data/rice";
import { saltCategories } from "@/data/salt";
import { ceo, team } from "@/data/team";
import { faqGroups, homeFaq } from "@/data/faq";
import { posts } from "@/data/posts";
import { certifications } from "@/data/certifications";
import { companyTimeline } from "@/data/timeline";
import { site } from "@/data/site";
import { shop } from "@/lib/images";
import { absUrl } from "@/lib/urls";

const upload = process.argv.includes("--upload-images");
const full = (file: string) => (file.startsWith("/") ? absUrl(file) : file.startsWith("http") ? file : shop(file, 2000));
const link = (file: string) => (file.startsWith("/") ? absUrl(file) : file.startsWith("http") ? file : shop(file).split("?")[0]);
const slug = (current: string) => ({ _type: "slug", current });
const keyed = <T extends object>(items: T[], prefix: string) => items.map((it, i) => ({ _key: `${prefix}${i}`, ...it }));
const upImage = (url: string) => ({ _type: "image", _sanityAsset: `image@${url}` });

/** One photo field: either an upload instruction or a pasted link. */
const photo = (field: string, externalField: string, url: string | null | undefined) =>
  !url ? {} : upload ? { [field]: upImage(full(url)) } : { [externalField]: link(url) };

const docs: Record<string, unknown>[] = [];

leatherCategories.forEach((c, order) => docs.push({ _id: `category-${c.slug}`, _type: "category", name: c.name, slug: slug(c.slug), short: c.short, coverStyle: c.coverStyle, subcategories: keyed(c.subcategories.map((s) => ({ _type: "subcategory", ...s })), "s"), order }));

leatherStyles.forEach((s, order) =>
  docs.push({
    _id: `product-leather-${s.slug}`,
    _type: "product",
    division: "leather",
    name: s.name,
    slug: slug(s.slug),
    category: { _type: "reference", _ref: `category-${s.category}` },
    subcategory: s.subcategory,
    corporateGift: s.categories.includes("corporate-gift-sets"),
    gender: s.gender,
    uses: s.uses,
    material: s.material,
    capacity: s.capacity,
    short: s.short,
    description: s.description,
    sizes: s.sizes,
    options: keyed(Object.entries(s.options).map(([name, values]) => ({ _type: "option", name, values })), "o"),
    colours: s.colours.map((c, i) => ({
      _key: `c${i}`,
      _type: "colourVariant",
      name: c.name,
      oldHandles: c.oldHandles,
      ...(upload ? { images: c.images.map((f, j) => ({ _key: `i${j}`, ...upImage(full(f)) })) } : { externalImages: c.images.map(link) }),
    })),
    featured: s.bestseller,
    publishedAt: s.publishedAt || undefined,
    order,
    moq: s.b2b.moq,
    leadTime: s.b2b.leadTime,
    sample: s.b2b.sample,
    customisation: s.b2b.customisation,
    packaging: s.b2b.packaging,
  }),
);

riceVarieties.forEach((v, order) => {
  const b = riceB2B(v);
  const riceSpec = Object.fromEntries(Object.entries(v.spec).filter(([k, val]) => k !== "moq" && val));
  docs.push({ _id: `product-rice-${v.slug}`, _type: "product", division: "rice", name: v.name, slug: slug(v.slug), short: v.tagline, description: v.description, types: v.types, showOnHome: v.home, riceSpec, ...photo("image", "externalImage", v.image), moq: b.moq, leadTime: b.leadTime, sample: b.sample, customisation: b.customisation, packaging: b.packaging, order });
});

saltCategories.forEach((c, order) => docs.push({ _id: `product-salt-${c.slug}`, _type: "product", division: "salt", name: c.name, slug: slug(c.slug), short: c.blurb, description: c.description, types: c.products, ...photo("image", "externalImage", c.image), moq: c.moq, customisation: c.customisation, packaging: c.packaging, order }));

docs.push({ _id: "team-ceo", _type: "teamMember", isCeo: true, name: ceo.name, slug: slug("ceo"), title: ceo.title, ...photo("photo", "externalPhoto", ceo.photo), bio: "", fullBio: ceo.fullBio, message: ceo.message, stats: keyed(ceo.stats.map((s) => ({ _type: "stat", ...s })), "t"), order: 0, showOnHome: true });
team.forEach((m) => docs.push({ _id: `team-${m.slug}`, _type: "teamMember", name: m.name, slug: slug(m.slug), title: m.title, ...photo("photo", "externalPhoto", m.photo), bio: m.bio, fullBio: m.fullBio, years: m.years, expertise: m.expertise, languages: m.languages, order: m.order, showOnHome: m.showOnHome }));

const homeQs = new Set(homeFaq.map((f) => f.q));
faqGroups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group }))).forEach((f, order) => docs.push({ _id: `faq-${order + 1}`, _type: "faq", question: f.q, answer: f.a, group: f.group, showOnHome: homeQs.has(f.q), order }));

certifications.forEach((c, order) => docs.push({ _id: `certificate-${c.key}`, _type: "certificate", name: c.name, iconKey: c.key, note: c.note, order }));

posts.forEach((p, order) => {
  let k = 0;
  const block = (text: string, style: string, listItem?: string) => {
    const id = `b${k++}`;
    return { _key: id, _type: "block", style, markDefs: [], ...(listItem ? { listItem, level: 1 } : {}), children: [{ _key: `${id}s`, _type: "span", text, marks: [] }] };
  };
  const body = p.body.flatMap((b) => (b.type === "ul" ? b.items.map((t) => block(t, "normal", "bullet")) : [block(b.text, b.type === "h2" ? "h2" : "normal")]));
  docs.push({ _id: `post-${p.slug}`, _type: "post", title: p.title, slug: slug(p.slug), category: p.category, excerpt: p.excerpt, ...photo("cover", "externalCover", p.cover), date: p.date, readMinutes: p.readMinutes, body, related: keyed(p.related.map((r) => ({ _type: "relatedLink", ...r })), "r"), order });
});

companyTimeline.forEach((t, order) => docs.push({ _id: `timeline-${t.year}`, _type: "timelineItem", ...t, order }));

docs.push({
  _id: "homeSettings",
  _type: "homeSettings",
  featured: featuredPicks.map((p, i) => ({ _key: `f${i}`, _type: "featuredItem", product: { _type: "reference", _ref: `product-leather-${p.slug}` }, displayName: p.name, image: link(p.image), hover: link(p.hover) })),
});
docs.push({ _id: "siteSettings", _type: "siteSettings", stats: site.stats });

fs.mkdirSync("scripts/.cache", { recursive: true });
fs.writeFileSync("scripts/.cache/sanity.ndjson", docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
const count: Record<string, number> = {};
for (const d of docs) count[d._type as string] = (count[d._type as string] ?? 0) + 1;
console.log(`${docs.length} documents → scripts/.cache/sanity.ndjson ${upload ? "(photos will be uploaded on import)" : "(photo links)"}`, count);
