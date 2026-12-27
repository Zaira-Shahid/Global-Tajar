
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionProductPage } from "@/components/division/DivisionProductPage";
import { clip } from "@/lib/seo";
import {
  honeyProducts,
  honeyB2B,
  honeySpecRows,
} from "@/data/honey";

export const dynamicParams = true;
export const revalidate = 300;

export const generateStaticParams = async () =>
  honeyProducts.map((v) => ({ variety: v.slug }));

type Props = {
  params: Promise<{ variety: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { variety } = await params;
  const v = honeyProducts.find((x) => x.slug === variety);

  if (!v) return {};

  return {
    title: `${v.name} | Natural Honey Exporter`,
    description: clip(
      `${v.name} for wholesale and export. ${v.tagline} Product specifications and packing details available on request.`,
    ),
    alternates: { canonical: `/honey/${v.slug}` },
  };
}

export default async function HoneyVarietyPage({ params }: Props) {
  const { variety } = await params;

  const v = honeyProducts.find((x) => x.slug === variety);

  if (!v) notFound();

  const related = honeyProducts
    .filter((x) => x.slug !== v.slug)
    .slice(0, 3);

  const specs = honeySpecRows(v);

  const keySpecs = specs.filter((row) =>
    ["Floral source", "Colour", "Taste", "Texture"].includes(row.label),
  );

  return (
    <DivisionProductPage
      division="honey"
      divisionName="Natural Honey"
      basePath="/honey"
      slug={v.slug}
      name={v.name}
      tagline={v.tagline}
      description={v.description}
      image={v.image}
      typesLabel="Honey variety"
      types={v.types}
      specs={specs}
      keySpecs={keySpecs}
      b2b={honeyB2B(v)}
      related={related.map((r) => ({
        slug: r.slug,
        name: r.name,
        text: r.tagline,
        image: r.image,
      }))}
      relatedTitle="Other Honey Varieties"
    />
  );
}
