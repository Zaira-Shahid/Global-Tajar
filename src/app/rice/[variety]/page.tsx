import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionProductPage } from "@/components/division/DivisionProductPage";
import { clip } from "@/lib/seo";
import { riceB2B, riceHomeSpecRows, riceSpecRows } from "@/data/rice";
import { getRiceVarieties } from "@/lib/content";

export const dynamicParams = true;
export const revalidate = 300;
export const generateStaticParams = async () => (await getRiceVarieties()).map((v) => ({ variety: v.slug }));

type Props = { params: Promise<{ variety: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { variety } = await params;
  const v = (await getRiceVarieties()).find((x) => x.slug === variety);
  if (!v) return {};
  return {
    title: /rice/i.test(v.name) ? v.name : `${v.name} Rice`,
    description: clip(`${v.name} rice, wholesale export from Pakistan. ${v.tagline} MOQ ${v.spec.moq}. Private label and export packing available.`),
    alternates: { canonical: `/rice/${v.slug}` },
  };
}

export default async function RiceVarietyPage({ params }: Props) {
  const { variety } = await params;
  const riceVarieties = await getRiceVarieties();
  const v = riceVarieties.find((x) => x.slug === variety);
  if (!v) notFound();
  const related = riceVarieties.filter((x) => x.slug !== v.slug).slice(0, 3);
  return (
    <DivisionProductPage
      division="rice"
      divisionName="Premium Rice"
      basePath="/rice"
      slug={v.slug}
      name={v.name}
      tagline={v.tagline}
      description={v.description}
      image={v.image}
      typesLabel="Types available"
      types={v.types}
      specs={riceSpecRows(v)}
      keySpecs={riceHomeSpecRows(v)}
      b2b={riceB2B(v)}
      related={related.map((r) => ({ slug: r.slug, name: r.name, text: r.tagline, image: r.image }))}
      relatedTitle="Other Rice Varieties"
    />
  );
}
