import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { ProductDetail, type DetailColour } from "@/components/product/ProductDetail";
import { ShippingTab } from "@/components/product/ShippingTab";
import { TrustStrip } from "@/components/product/TrustStrip";
import { RelatedRow } from "@/components/product/RelatedRow";
import { stylesInCategory, styleUrl } from "@/data/leather";
import { getLeather } from "@/lib/content";
import { shop } from "@/lib/images";
import { clip } from "@/lib/seo";
import { toCard } from "@/lib/leather-view";
import { absUrl } from "@/lib/urls";
import { site } from "@/data/site";

export const dynamicParams = true; // products added in the CMS appear without a rebuild
export const revalidate = 300;
export const generateStaticParams = async () => (await getLeather()).styles.map((s) => ({ category: s.category, product: s.slug }));

type Props = { params: Promise<{ category: string; product: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product } = await params;
  const { styles, categories } = await getLeather();
  const s = styles.find((x) => x.slug === product);
  if (!s || s.category !== category) return {};
  const colours = s.colours.map((c) => c.name).filter((c) => c !== "Standard");
  return {
    title: s.seoTitle || s.name,
    description: s.seoDescription || clip(`${s.name}: wholesale leather ${(categories.find((c) => c.slug === s.category)?.name ?? "goods").toLowerCase()}${colours.length ? ` in ${colours.slice(0, 4).join(", ")}` : ""}. Private label available — MOQ and lead time on request. ${s.short}`),
    alternates: { canonical: styleUrl(s) },
    openGraph: { images: [{ url: shop(s.colours[0].images[0], 1200) }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params;
  const { styles, categories } = await getLeather();
  const s = styles.find((x) => x.slug === product);
  if (!s || s.category !== category) notFound();
  const cat = categories.find((c) => c.slug === s.category) ?? { slug: s.category, name: s.category, subcategories: [] };
  const subName = new Map(categories.flatMap((c) => c.subcategories.map((x) => [x.slug, x.name] as const)));
  const path = styleUrl(s);

  const colours: DetailColour[] = s.colours.map((c) => ({
    name: c.name,
    images: c.images.map((f) => ({ src: shop(f, 1000), thumb: shop(f, 160), full: shop(f, 1800) })),
  }));
  const colourNames = s.colours.map((c) => c.name).filter((c) => c !== "Standard");

  const keySpecs = [
    { label: "Material", value: s.material },
    ...(s.capacity ? [{ label: "Capacity", value: s.capacity }] : []),
    { label: "Made in", value: "Pakistan (Sialkot / Lahore)" },
    { label: "Suitable for", value: s.gender.join(" & ") },
    { label: "Use", value: s.uses.join(", ") },
  ];
  const allSpecs = [
    ...keySpecs,
    { label: "Category", value: `${cat.name} › ${subName.get(s.subcategory) ?? s.subcategory}` },
    ...(colourNames.length ? [{ label: "Colours", value: colourNames.join(", ") }] : []),
    ...(s.sizes.length ? [{ label: "Sizes", value: s.sizes.join(", ") }] : []),
    ...Object.entries(s.options).map(([k, v]) => ({ label: k, value: v.join(", ") })),
    { label: "Dimensions", value: "On request — included in the spec sheet" },
  ];

  const related = [...stylesInCategory(s.category, s.subcategory, styles), ...stylesInCategory(s.category, undefined, styles)]
    .filter((x, i, a) => x.slug !== s.slug && a.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 8)
    .map((x, i) => toCard(x, i, categories.find((c) => c.slug === x.category)?.name));

  // Product structured data — intentionally NO offers/price (B2B).
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: s.name,
    description: s.description,
    image: s.colours.flatMap((c) => c.images.slice(0, 2)).slice(0, 6).map((f) => shop(f, 1200)),
    category: `${cat.name} › ${subName.get(s.subcategory) ?? s.subcategory}`,
    material: s.material,
    ...(colourNames.length ? { color: colourNames } : {}),
    brand: { "@type": "Brand", name: site.name },
    url: absUrl(path),
  };

  const para = (t: string) => t.split(/(?<=[.!?])\s+(?=[A-Z])/).reduce<string[]>((acc, sent, i) => {
    if (i % 3 === 0) acc.push(sent);
    else acc[acc.length - 1] += " " + sent;
    return acc;
  }, []);

  const tabs = [
    {
      id: "description",
      label: "Description",
      content: (
        <div className="max-w-3xl space-y-4 text-ink/80">
          {para(s.description).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      ),
    },
    {
      id: "specs",
      label: "Specifications",
      content: (
        <dl className="max-w-3xl divide-y divide-black/10 rounded-[14px] bg-white px-5 text-sm shadow-sm">
          {allSpecs.map((r) => (
            <div key={r.label} className="grid grid-cols-[9rem_1fr] gap-3 py-3">
              <dt className="font-semibold text-navy">{r.label}</dt>
              <dd className="text-ink/80">{r.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "customisation",
      label: "Customisation",
      content: (
        <div className="max-w-3xl">
          <ul className="grid gap-2 sm:grid-cols-2">
            {s.b2b.customisation.map((c) => (
              <li key={c} className="rounded-lg bg-white px-4 py-3 text-sm shadow-sm">{c}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/70">Send us your logo, colour references and packaging brief with your quote request — samples can be branded where applicable.</p>
        </div>
      ),
    },
    {
      id: "shipping",
      label: "Packaging & Shipping",
      content: <ShippingTab packaging={s.b2b.packaging} />,
    },
  ];

  return (
    <div data-division="leather">
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-6 md:px-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Leather Goods", href: "/leather" },
            { label: cat.name, href: `/leather/${cat.slug}` },
            { label: s.name },
          ]}
        />
        <div className="mt-6">
          <ProductDetail
            slug={s.slug}
            name={s.name}
            division="Leather"
            category={cat.name}
            short={s.short}
            colours={colours}
            sizes={s.sizes}
            keySpecs={keySpecs}
            b2b={s.b2b}
            path={path}
            url={absUrl(path)}
            cover={shop(s.colours[0].images[0], 200)}
          />
        </div>

        <div className="mt-14">
          <Tabs label="Product information" tabs={tabs} />
        </div>

        <div className="mt-10">
          <TrustStrip />
        </div>
      </div>

      {related.length > 0 && (
        <Section className="bg-white !py-16">
          <SectionHeading align="left" eyebrow="You May Also Like" title="Related Styles" />
          <div className="mt-8">
            <RelatedRow items={related} />
          </div>
        </Section>
      )}

      <CtaBand division="Leather Goods" title="Interested in this style?" text="Request a quote with your quantity and branding requirements — we reply within 24 hours." quoteHref={`/contact?product=${s.slug}&division=leather`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
