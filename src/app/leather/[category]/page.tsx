import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { LeatherListing } from "@/components/product/LeatherListing";
import { categoryCount, categoryCover, stylesInCategory } from "@/data/leather";
import { getLeather } from "@/lib/content";
import { shop } from "@/lib/images";
import { clip } from "@/lib/seo";
import { toCard } from "@/lib/leather-view";

export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = async () => (await getLeather()).categories.map((c) => ({ category: c.slug }));

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const { styles, categories } = await getLeather();
  const c = categories.find((x) => x.slug === category);
  if (!c) return {};
  return {
    title: `${c.name} — Wholesale Leather Goods`,
    description: clip(`${c.short} ${categoryCount(c.slug, styles)} styles for wholesale, private label and OEM from Pakistan.`),
    alternates: { canonical: `/leather/${c.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const { styles: allStyles, categories: leatherCategories } = await getLeather();
  const cat = leatherCategories.find((c) => c.slug === category);
  if (!cat) notFound();
  const subName = new Map(leatherCategories.flatMap((c) => c.subcategories.map((s) => [s.slug, s.name] as const)));

  const styles = stylesInCategory(cat.slug, undefined, allStyles);
  const items = styles.map((s, i) => toCard(s, i, leatherCategories.find((c) => c.slug === s.category)?.name));
  const subs = [...new Set(styles.map((s) => s.subcategory))].map((slug) => ({ slug, name: subName.get(slug) ?? slug }));
  const related = leatherCategories.filter((c) => c.slug !== cat.slug);

  return (
    <div data-division="leather">
      <section className="bg-navy py-12 md:py-16" aria-label={cat.name}>
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 md:grid-cols-[1fr_320px] md:px-6">
          <div>
            <Breadcrumbs onDark items={[{ label: "Home", href: "/" }, { label: "Leather Goods", href: "/leather" }, { label: cat.name }]} />
            <Eyebrow onDark className="mt-6">Leather Goods</Eyebrow>
            <h1 className="mt-2 font-display text-4xl font-bold !text-cream md:text-5xl">{cat.name}</h1>
            <p className="mt-4 max-w-xl text-cream/80">{cat.short}</p>
            <p className="mt-3 text-sm text-gold">{styles.length} styles · wholesale, private label &amp; OEM</p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)] md:block">
            <Image src={shop(categoryCover(cat.slug, allStyles, leatherCategories), 700)} alt="" fill priority sizes="320px" className="object-cover" />
          </div>
        </div>
      </section>

      <Section className="!py-12 md:!py-16">
        <LeatherListing items={items} subs={subs} />
      </Section>

      <Section className="bg-white !py-16 md:!py-20">
        <SectionHeading eyebrow="Keep Exploring" title="Related Categories" />
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {related.map((c) => (
            <li key={c.slug}>
              <Link href={`/leather/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-navy/30 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-cream">
                {c.name} <span className="text-ink/70">({categoryCount(c.slug, allStyles)})</span> <ArrowRight size={14} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand division="Leather Goods" title={`Need ${cat.name.toLowerCase()} for your brand?`} text="Send us the styles, quantities and any logo or colour requirements — we reply within 24 hours." quoteHref={`/contact?division=leather&category=${cat.slug}`} />
    </div>
  );
}
