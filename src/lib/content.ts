// The one place pages get content from (server only). CMS first; local src/data as the fallback for every entity,
// so an empty or unreachable CMS never blanks the site.
import { cache } from "react";
import { sanityFetch } from "@/sanity/fetch";
import { queries } from "@/sanity/queries";
import * as map from "@/sanity/map";
import { leatherStyles, type LeatherStyle } from "@/data/leather";
import { leatherCategories, type LeatherCategory } from "@/data/leather-categories";
import { featuredLeather, featuredPicks, toFeatured, type FeaturedLeather } from "@/data/featured-leather";
import { riceVarieties } from "@/data/rice";
import { saltCategories } from "@/data/salt";
import { ceo as localCeo, team as localTeam } from "@/data/team";
import { faqGroups, homeFaq, type Faq, type FaqGroup } from "@/data/faq";
import { posts as localPosts } from "@/data/posts";
import { certifications as localCerts } from "@/data/certifications";
import { companyTimeline } from "@/data/timeline";
import { site } from "@/data/site";

const nonEmpty = <T>(v: T[] | null | undefined): v is T[] => !!v && v.length > 0;

export const getLeather = cache(async (): Promise<{ styles: LeatherStyle[]; categories: LeatherCategory[] }> => {
  const [products, categories] = await Promise.all([sanityFetch<map.CmsLeather[]>(queries.leather), sanityFetch<LeatherCategory[]>(queries.categories)]);
  const styles = nonEmpty(products) ? map.toStyles(products) : [];
  return {
    styles: styles.length ? styles : leatherStyles,
    categories: nonEmpty(categories) ? map.toCategories(categories) : leatherCategories,
  };
});

export const getRiceVarieties = cache(async () => {
  const docs = await sanityFetch<map.CmsRice[]>(queries.rice);
  return nonEmpty(docs) ? map.toRice(docs) : riceVarieties;
});

export const getSaltCategories = cache(async () => {
  const docs = await sanityFetch<map.CmsSalt[]>(queries.salt);
  return nonEmpty(docs) ? map.toSalt(docs) : saltCategories;
});

export const getTeam = cache(async () => {
  const docs = await sanityFetch<map.CmsMember[]>(queries.team);
  if (!nonEmpty(docs)) return { ceo: localCeo, team: localTeam };
  const boss = docs.find((d) => d.isCeo);
  const members = docs.filter((d) => !d.isCeo).map(map.toMember);
  return {
    ceo: boss
      ? {
          name: boss.name ?? localCeo.name,
          title: boss.title ?? localCeo.title,
          photo: boss.photo || localCeo.photo,
          education: "",
          fullBio: boss.fullBio || boss.bio || localCeo.fullBio,
          message: boss.message || localCeo.message,
          stats: boss.stats?.length ? boss.stats : localCeo.stats,
          linkedin: boss.linkedin || "",
        }
      : localCeo,
    team: members.length ? members : localTeam,
  };
});

export const getFaq = cache(async (): Promise<{ groups: FaqGroup[]; home: Faq[] }> => {
  const docs = await sanityFetch<{ question: string; answer: string; group?: string; showOnHome?: boolean }[]>(queries.faq);
  if (!nonEmpty(docs)) return { groups: faqGroups, home: homeFaq };
  const home = docs.filter((d) => d.showOnHome).map((d) => ({ q: d.question, a: d.answer }));
  return { groups: map.toFaqGroups(docs), home: home.length ? home : docs.slice(0, 5).map((d) => ({ q: d.question, a: d.answer })) };
});

export const getPosts = cache(async () => {
  const docs = await sanityFetch<map.CmsPost[]>(queries.posts);
  return nonEmpty(docs) ? map.toPosts(docs) : localPosts;
});

export const getCertifications = cache(async () => {
  const docs = await sanityFetch<{ name: string; iconKey?: string; note?: string; scan?: string }[]>(queries.certificates);
  return nonEmpty(docs) ? map.toCertifications(docs) : localCerts;
});

export const getTimeline = cache(async () => {
  const docs = await sanityFetch<{ year: string; title: string; text: string }[]>(queries.timeline);
  return nonEmpty(docs) ? docs : companyTimeline;
});

export type Testimonial = { quote: string; name: string; company?: string; country?: string };
export const getTestimonials = cache(async (): Promise<Testimonial[]> => (await sanityFetch<Testimonial[]>(queries.testimonials)) ?? []);

export const getFeaturedLeather = cache(async (): Promise<FeaturedLeather[]> => {
  const [home, leather] = await Promise.all([
    sanityFetch<{ featured?: { slug?: string; displayName?: string; image?: string; hover?: string }[] }>(queries.home),
    getLeather(),
  ]);
  const catName = (slug: string) => leather.categories.find((c) => c.slug === slug)?.name;
  const picks = home?.featured?.length ? home.featured.map((f) => ({ slug: f.slug ?? "", name: f.displayName, image: f.image, hover: f.hover })) : featuredPicks;
  const out = picks.flatMap((p) => {
    const s = leather.styles.find((x) => x.slug === p.slug);
    return s ? [toFeatured(s, p, catName(s.category))] : [];
  });
  return out.length ? out : featuredLeather;
});

/** Office address, social links and headline numbers (contact details stay in src/data/site.ts). */
export const getSettings = cache(async () => {
  const d = await sanityFetch<{ address?: string; social?: Record<string, string>; stats?: Partial<typeof site.stats> }>(queries.settings);
  return {
    address: d?.address || site.address,
    social: Object.fromEntries(Object.entries({ ...site.social, ...d?.social }).filter(([, v]) => !!v)) as Record<string, string>,
    stats: { ...site.stats, ...Object.fromEntries(Object.entries(d?.stats ?? {}).filter(([, v]) => typeof v === "number")) } as { countries: number; years: number; buyers: number; divisions: number },
  };
});
