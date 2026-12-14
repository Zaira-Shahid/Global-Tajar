// Proves the CMS path returns the same content as the local data: exports NDJSON, then runs the real GROQ queries
// and mappers over it (groq-js) and compares. No Sanity account needed.   npm run cms:verify
import assert from "node:assert/strict";
import * as content from "@/lib/content";
import { leatherStyles } from "@/data/leather";
import { leatherCategories } from "@/data/leather-categories";
import { featuredLeather } from "@/data/featured-leather";
import { riceVarieties, riceB2B, riceSpecRows } from "@/data/rice";
import { saltCategories } from "@/data/salt";
import { team, ceo } from "@/data/team";
import { faqGroups, homeFaq } from "@/data/faq";
import { posts } from "@/data/posts";
import { certifications } from "@/data/certifications";
import { companyTimeline } from "@/data/timeline";
import { shop } from "@/lib/images";
import { siteUrl } from "@/lib/urls";

const file = (u: string) => u.replace(/\?.*$/, "").replace(siteUrl(), "");
const images = (list: string[]) => list.map((f) => file(shop(f)));
const fails: string[] = [];
const check = (name: string, fn: () => void) => {
  try {
    fn();
    console.log("PASS", name);
  } catch (e) {
    fails.push(name);
    console.log("FAIL", name, "\n", (e as Error).message.slice(0, 600));
  }
};

async function main() {
  process.env.SANITY_FIXTURE ||= "scripts/.cache/sanity.ndjson"; // run the queries against the export
  const { styles, categories } = await content.getLeather();
  check(`leather: ${styles.length} styles come from the CMS export`, () => assert.equal(styles.length, leatherStyles.length));
  const pick = (s: (typeof styles)[number]) => ({
    slug: s.slug, name: s.name, category: s.category, subcategory: s.subcategory, categories: s.categories, gender: s.gender, uses: s.uses,
    material: s.material, capacity: s.capacity ?? null, description: s.description, short: s.short, sizes: s.sizes, options: s.options,
    b2b: s.b2b, colours: s.colours.map((c) => ({ name: c.name, oldHandles: c.oldHandles, images: images(c.images) })),
  });
  check("leather: every field and photo matches", () => assert.deepEqual(styles.map(pick), leatherStyles.map(pick)));
  check("leather categories match", () => assert.deepEqual(categories, leatherCategories));
  const featured = await content.getFeaturedLeather();
  const card = (f: (typeof featured)[number]) => ({ ...f, image: file(f.image), hover: file(f.hover) });
  check("home featured carousel matches (order, photos, names)", () => assert.deepEqual(featured.map(card), featuredLeather.map(card)));

  const rice = await content.getRiceVarieties();
  check("rice: specs, types and wholesale box match", () =>
    assert.deepEqual(rice.map((v) => [v.slug, v.name, v.tagline, v.description, v.types, v.home, riceSpecRows(v), riceB2B(v)]), riceVarieties.map((v) => [v.slug, v.name, v.tagline, v.description, v.types, v.home, riceSpecRows(v), riceB2B(v)])));
  const salt = await content.getSaltCategories();
  check("salt categories match", () => assert.deepEqual(salt.map((c) => ({ ...c, image: c.image && file(c.image) })), saltCategories.map((c) => ({ ...c, image: c.image && file(c.image) }))));

  const t = await content.getTeam();
  check("team: CEO matches", () => assert.deepEqual([t.ceo.name, t.ceo.title, t.ceo.fullBio, t.ceo.message, t.ceo.stats.map((s) => [s.value, s.label])], [ceo.name, ceo.title, ceo.fullBio, ceo.message, ceo.stats.map((s) => [s.value, s.label])]));
  check("team members match", () => assert.deepEqual(t.team.map((m) => [m.name, m.title, m.bio, m.order, m.expertise, file(m.photo)]), team.map((m) => [m.name, m.title, m.bio, m.order, m.expertise, file(m.photo)])));
  const faq = await content.getFaq();
  check("FAQ groups and home questions match", () => { assert.deepEqual(faq.groups, faqGroups); assert.deepEqual(faq.home.map((f) => f.q).sort(), homeFaq.map((f) => f.q).sort()); });
  const p = await content.getPosts();
  const post = (x: (typeof posts)[number]) => ({ ...x, cover: file(x.cover) });
  const bySlug = <T extends { slug: string }>(l: T[]) => [...l].sort((a, b) => a.slug.localeCompare(b.slug));
  check("blog posts and article bodies match", () => assert.deepEqual(bySlug(p.map(post)), bySlug(posts.map(post))));
  const certs = await content.getCertifications();
  check("certifications match", () => assert.deepEqual(certs, certifications));
  const tl = await content.getTimeline();
  check("timeline matches", () => assert.deepEqual(tl, companyTimeline));
  const st = await content.getSettings();
  check("site stats come through", () => assert.equal(st.stats.countries, 40));
  const testimonials = await content.getTestimonials();
  check("no testimonials → section stays hidden", () => assert.deepEqual(testimonials, []));

  console.log(fails.length ? `\n${fails.length} FAILED` : "\nAll CMS parity checks passed");
  process.exit(fails.length ? 1 : 0);
}
void main();
