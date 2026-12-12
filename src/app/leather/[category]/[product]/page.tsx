import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Globe2, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { ProductDetail, type DetailColour } from "@/components/product/ProductDetail";
import { RelatedRow } from "@/components/product/RelatedRow";
import { certifications } from "@/data/certifications";
import { getStyle, leatherStyles, stylesInCategory, styleUrl } from "@/data/leather";
import { categoryBySlug, leatherCategories } from "@/data/leather-categories";
import { exportDocuments, paymentTerms, shippingTerms } from "@/data/timeline";
import { shop } from "@/lib/images";
import { toCard } from "@/lib/leather-view";
import { absUrl } from "@/lib/urls";
import { site } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => leatherStyles.map((s) => ({ category: s.category, product: s.slug }));

type Props = { params: Promise<{ category: string; product: string }> };

const subName = new Map(leatherCategories.flatMap((c) => c.subcategories.map((s) => [s.slug, s.name] as const)));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product } = await params;
  const s = getStyle(product);
  if (!s || s.category !== category) return {};
  const colours = s.colours.map((c) => c.name).filter((c) => c !== "Standard");
  return {
    title: `${s.name} — Wholesale & Private Label`,
    description: `${s.short} ${colours.length ? `Colours: ${colours.join(", ")}. ` : ""}MOQ and lead time on request.`.slice(0, 300),
    alternates: { canonical: styleUrl(s) },
    openGraph: { images: [{ url: shop(s.colours[0].images[0], 1200) }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params;
  const s = getStyle(product);
  if (!s || s.category !== category) notFound();
  const cat = categoryBySlug(s.category)!;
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

  const related = [...stylesInCategory(s.category, s.subcategory), ...stylesInCategory(s.category)]
    .filter((x, i, a) => x.slug !== s.slug && a.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 8)
    .map((x, i) => toCard(x, i));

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
      content: (
        <div className="grid max-w-4xl gap-8 text-sm md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg font-bold">Packaging</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{s.b2b.packaging.map((p) => <li key={p}>{p}</li>)}</ul>
            <h3 className="mt-6 font-display text-lg font-bold">Payment</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{paymentTerms.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">Shipping terms</h3>
            <ul className="mt-2 space-y-2 text-ink/80">
              {shippingTerms.map((t) => (
                <li key={t.term}><strong className="text-navy">{t.term}</strong> — {t.text}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-display text-lg font-bold">Documents</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{exportDocuments.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      ),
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

        {/* Trust strip */}
        <ul className="mt-10 grid gap-4 rounded-[14px] bg-navy p-6 text-cream sm:grid-cols-3" aria-label="Why buy from Global Tajar">
          <li className="flex items-center gap-3">
            <ShieldCheck aria-hidden className="shrink-0 text-gold" />
            <span className="text-sm">{certifications.slice(0, 3).map((c) => c.name).join(" · ")}</span>
          </li>
          <li className="flex items-center gap-3">
            <Globe2 aria-hidden className="shrink-0 text-gold" />
            <span className="text-sm">Exported to {site.stats.countries}+ countries</span>
          </li>
          <li className="flex items-center gap-3">
            <Clock aria-hidden className="shrink-0 text-gold" />
            <span className="text-sm">Reply within 24 hours</span>
          </li>
        </ul>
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
