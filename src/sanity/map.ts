// Pure mappers: CMS query results → the same shapes the site already uses (src/data types).
import { b2bDefaults, type LeatherStyle } from "@/data/leather";
import type { LeatherCategory } from "@/data/leather-categories";
import type { RiceVariety } from "@/data/rice";
import type { SaltCategory } from "@/data/salt";
import type { TeamMember } from "@/data/team";
import type { FaqGroup } from "@/data/faq";
import type { Post, PostBlock } from "@/data/posts";
import type { Certification } from "@/data/certifications";

type Maybe<T> = T | null | undefined;
const s = (v: Maybe<string>) => v ?? "";
const list = <T>(v: Maybe<T[]>) => (v ?? []).filter(Boolean);

export type CmsLeather = {
  name: string; slug: string; category?: string; subcategory?: string; corporateGift?: boolean; gender?: string[]; uses?: string[];
  material?: string; capacity?: string; short?: string; description?: string; sizes?: string[]; options?: { name: string; values: string[] }[];
  featured?: boolean; publishedAt?: string; seoTitle?: string; seoDescription?: string; moq?: string; leadTime?: string; sample?: boolean;
  customisation?: string[]; packaging?: string[]; colours?: { name: string; oldHandles?: string[]; images?: string[] }[];
};

/** Products without a slug, category or at least one photo are skipped rather than breaking the site. */
export const toStyles = (docs: CmsLeather[]): LeatherStyle[] =>
  docs.flatMap((d) => {
    const colours = list(d.colours).map((c) => ({ name: c.name || "Standard", oldHandles: list(c.oldHandles), images: list(c.images) })).filter((c) => c.images.length);
    if (!d.slug || !d.name || !d.category || !colours.length) return [];
    const extra = d.corporateGift && d.category !== "corporate-gift-sets";
    return [
      {
        slug: d.slug,
        name: d.name,
        category: d.category,
        subcategory: s(d.subcategory),
        categories: extra ? [d.category, "corporate-gift-sets"] : [d.category],
        gender: (list(d.gender).length ? list(d.gender) : ["Men", "Women"]) as LeatherStyle["gender"],
        uses: list(d.uses).length ? list(d.uses) : ["Casual"],
        material: d.material || "Leather",
        ...(d.capacity ? { capacity: d.capacity } : {}),
        description: d.description || d.short || `${d.name} — handcrafted leather, made to order for wholesale and private-label buyers.`,
        short: d.short || s(d.description).slice(0, 190),
        sizes: list(d.sizes),
        options: Object.fromEntries(list(d.options).map((o) => [o.name, list(o.values)])),
        bestseller: !!d.featured,
        featured: !!d.featured,
        publishedAt: s(d.publishedAt),
        colours,
        b2b: {
          moq: d.moq || b2bDefaults.moq,
          leadTime: d.leadTime || b2bDefaults.leadTime,
          sample: d.sample ?? b2bDefaults.sample,
          customisation: list(d.customisation).length ? list(d.customisation) : b2bDefaults.customisation,
          packaging: list(d.packaging).length ? list(d.packaging) : b2bDefaults.packaging,
        },
        ...(d.seoTitle ? { seoTitle: d.seoTitle } : {}),
        ...(d.seoDescription ? { seoDescription: d.seoDescription } : {}),
      },
    ];
  });

export const toCategories = (docs: LeatherCategory[]): LeatherCategory[] =>
  docs.filter((c) => c.slug && c.name).map((c) => ({ ...c, short: s(c.short), coverStyle: s(c.coverStyle), subcategories: list(c.subcategories) }));

export type CmsRice = Omit<RiceVariety, "image" | "types" | "home" | "spec" | "b2b"> & {
  image?: string; types?: string[]; showOnHome?: boolean; riceSpec?: Partial<RiceVariety["spec"]>; moq?: string; leadTime?: string; sample?: boolean; customisation?: string[]; packaging?: string[];
};
export const toRice = (docs: CmsRice[]): RiceVariety[] =>
  docs.filter((d) => d.slug && d.name).map((d) => {
    const r = d.riceSpec ?? {};
    return {
      slug: d.slug,
      name: d.name,
      tagline: s(d.tagline),
      description: d.description || s(d.tagline),
      image: d.image || null,
      types: list(d.types),
      home: !!d.showOnHome,
      spec: {
        grainLength: r.grainLength || null, moisture: r.moisture || null, broken: r.broken || null, purity: r.purity || null,
        polish: r.polish || null, cropYear: r.cropYear || null, packing: r.packing || "On request", container20: r.container20 || null,
        container40: r.container40 || null, moq: d.moq || "On request",
      },
      b2b: { leadTime: d.leadTime, sample: d.sample, customisation: list(d.customisation), packaging: list(d.packaging) },
    };
  });

export type CmsSalt = Partial<Omit<SaltCategory, "products">> & { types?: string[] };
export const toSalt = (docs: CmsSalt[]): SaltCategory[] =>
  docs.filter((d) => d.slug && d.name).map((d) => ({
    slug: d.slug!,
    name: d.name!,
    blurb: s(d.blurb),
    description: d.description || s(d.blurb),
    image: d.image || null,
    products: list(d.types),
    moq: d.moq || "On request",
    customisation: list(d.customisation),
    packaging: list(d.packaging),
  }));

export type CmsMember = Partial<TeamMember> & { isCeo?: boolean; message?: string; stats?: { value: number; label: string }[] };
export const toMember = (d: CmsMember, i: number): TeamMember => ({
  slug: d.slug || `member-${i}`,
  name: s(d.name),
  title: s(d.title),
  photo: s(d.photo),
  bio: s(d.bio),
  fullBio: d.fullBio || s(d.bio),
  ...(d.years ? { years: d.years } : {}),
  expertise: list(d.expertise),
  languages: list(d.languages),
  linkedin: s(d.linkedin),
  email: s(d.email),
  whatsapp: s(d.whatsapp),
  order: d.order ?? i,
  showOnHome: d.showOnHome ?? true,
});

export const toFaqGroups = (docs: { question: string; answer: string; group?: string }[]): FaqGroup[] => {
  const order = ["General", "Leather", "Rice", "Salt", "Shipping & Payment"];
  return order
    .map((group) => ({ group, items: docs.filter((d) => (d.group || "General") === group).map((d) => ({ q: d.question, a: d.answer })) }))
    .filter((g) => g.items.length);
};

type Block = { _type: string; style?: string; listItem?: string; children?: { text?: string }[] };
/** Portable Text → the simple h2 / paragraph / bullet-list blocks the article template renders. */
export const toBlocks = (body: Maybe<Block[]>): PostBlock[] => {
  const out: PostBlock[] = [];
  for (const b of list(body)) {
    if (b._type !== "block") continue;
    const text = list(b.children).map((c) => c.text ?? "").join("").trim();
    if (!text) continue;
    if (b.listItem) {
      const last = out[out.length - 1];
      if (last?.type === "ul") last.items.push(text);
      else out.push({ type: "ul", items: [text] });
    } else out.push({ type: b.style === "h2" ? "h2" : "p", text });
  }
  return out;
};

export type CmsPost = Omit<Post, "body"> & { body?: Block[] };
export const toPosts = (docs: CmsPost[]): Post[] =>
  docs.filter((d) => d.slug && d.title).map((d) => ({
    slug: d.slug, title: d.title, category: d.category, excerpt: s(d.excerpt), cover: s(d.cover), date: s(d.date),
    readMinutes: d.readMinutes || 3, related: list(d.related), body: toBlocks(d.body),
  }));

export const toCertifications = (docs: { name: string; iconKey?: string; note?: string; scan?: string }[]): Certification[] =>
  docs.filter((d) => d.name).map((d) => ({ key: d.iconKey || "iso", name: d.name, note: s(d.note), ...(d.scan ? { scan: d.scan } : {}) }));
