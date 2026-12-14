import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionProductPage } from "@/components/division/DivisionProductPage";
import { clip } from "@/lib/seo";
import { saltB2B, saltGrades } from "@/data/salt";
import { getSaltCategories } from "@/lib/content";

export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = async () => (await getSaltCategories()).map((c) => ({ category: c.slug }));

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = (await getSaltCategories()).find((x) => x.slug === category);
  if (!c) return {};
  return {
    title: c.name,
    description: clip(`${c.name}, wholesale export from Pakistan. ${c.blurb} MOQ ${c.moq}. Private label available.`),
    alternates: { canonical: `/salt/${c.slug}` },
  };
}

export default async function SaltCategoryPage({ params }: Props) {
  const { category } = await params;
  const saltCategories = await getSaltCategories();
  const c = saltCategories.find((x) => x.slug === category);
  if (!c) notFound();

  const sized = saltGrades.filter((g) => g.size).map((g) => `${g.grade} ${g.size}`);
  const specs = [
    { label: "Origin", value: "Khewra Salt Mines, Pakistan" },
    { label: "Products", value: c.products.join(" · ") },
    ...(c.slug === "edible-pink-salt" ? [{ label: "Mesh sizes", value: `${sized.join(" · ")} · other grades on request` }] : []),
    { label: "MOQ", value: c.moq },
    { label: "Packaging", value: c.packaging.join(" · ") },
  ];
  const keySpecs = specs.filter((s) => ["Origin", "Products", "MOQ"].includes(s.label));
  const related = saltCategories.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <DivisionProductPage
      division="salt"
      divisionName="Pink Himalayan Salt"
      basePath="/salt"
      slug={c.slug}
      name={c.name}
      tagline={c.blurb}
      description={c.description}
      image={c.image}
      typesLabel="Products & grades"
      types={c.products}
      specs={specs}
      keySpecs={keySpecs}
      b2b={saltB2B(c)}
      related={related.map((r) => ({ slug: r.slug, name: r.name, text: r.blurb, image: r.image }))}
      relatedTitle="Other Salt Categories"
    />
  );
}
