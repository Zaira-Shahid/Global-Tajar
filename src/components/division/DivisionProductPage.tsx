
import Image from "next/image";
import { FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { AddToInquiryButton } from "@/components/inquiry/AddToInquiryButton";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { B2BBox } from "@/components/product/B2BBox";
import { ShippingTab } from "@/components/product/ShippingTab";
import { TrustStrip } from "@/components/product/TrustStrip";
import { DivisionCard } from "./DivisionCard";
import type { B2B } from "@/data/leather";
import { absUrl } from "@/lib/urls";
import { isIllustrative } from "@/lib/images";
import { site } from "@/data/site";

export type RelatedItem = {
  slug: string;
  name: string;
  text: string;
  image: string | null;
};

/** Shared product template for rice, salt and honey products. */
export function DivisionProductPage({
  division,
  divisionName,
  basePath,
  slug,
  name,
  tagline,
  description,
  image,
  typesLabel,
  types,
  specs,
  keySpecs,
  b2b,
  related,
  relatedTitle,
}: {
  division: "rice" | "salt" | "honey";
  divisionName: string;
  basePath: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string | null;
  typesLabel: string;
  types: string[];
  specs: { label: string; value: string }[];
  keySpecs: { label: string; value: string }[];
  b2b: B2B;
  related: RelatedItem[];
  relatedTitle: string;
}) {
  const path = `${basePath}/${slug}`;
  const Div =
    division === "rice" ? "Rice" : division === "salt" ? "Salt" : "Honey";

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    category: divisionName,
    ...(image ? { image: [image.startsWith("/") ? absUrl(image) : image] } : {}),
    brand: { "@type": "Brand", name: site.name },
    url: absUrl(path),
    additionalProperty: specs.map((s) => ({
      "@type": "PropertyValue",
      name: s.label,
      value: s.value,
    })),
  };

  const tabs = [
    {
      id: "description",
      label: "Description",
      content: <p className="max-w-3xl text-ink/80">{description}</p>,
    },
    {
      id: "specs",
      label: "Specifications",
      content: (
        <dl className="max-w-3xl divide-y divide-black/10 rounded-[14px] bg-white px-5 text-sm shadow-sm">
          {specs.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[9rem_1fr] gap-3 py-3"
            >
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
            {b2b.customisation.map((c) => (
              <li
                key={c}
                className="rounded-lg bg-white px-4 py-3 text-sm shadow-sm"
              >
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/70">
            Send us your brand artwork and packaging brief with your quote
            request — samples can be branded where applicable.
          </p>
        </div>
      ),
    },
    {
      id: "shipping",
      label: "Packaging & Shipping",
      content: <ShippingTab packaging={b2b.packaging} />,
    },
  ];

  return (
    <div data-division={division}>
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-6 md:px-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: divisionName, href: basePath },
            { label: name },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
          <div className="relative aspect-square overflow-hidden rounded-[14px] bg-white shadow-sm">
            {isIllustrative(image) && (
              <span className="absolute bottom-3 right-3 z-10 rounded-full bg-navy-deep/75 px-3 py-1 text-xs text-cream">
                Illustrative photo
              </span>
            )}

            <span
              aria-hidden
              className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[var(--accent)]"
            />

            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <Placeholder label={name} division={division} />
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-text)]">
              {divisionName}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              {name}
            </h1>
            <p className="mt-4 text-ink/75">{tagline}</p>

            <div className="mt-6">
              <p className="text-sm font-semibold text-navy">{typesLabel}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {types.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--accent)]/60 bg-white px-3.5 py-1.5 text-sm text-[var(--accent-text)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 divide-y divide-black/10 rounded-[14px] bg-white px-5 text-sm shadow-sm">
              {keySpecs.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-[8rem_1fr] gap-3 py-3"
                >
                  <dt className="font-semibold text-navy">{s.label}</dt>
                  <dd className="text-ink/80">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <B2BBox b2b={b2b} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/contact?product=${slug}&division=${division}`}>
                Get a Quote for this product
              </Button>
              <WhatsAppButton
                product={name}
                division={Div}
                url={absUrl(path)}
                className="!px-5 !py-3 !text-sm"
              />
              <AddToInquiryButton
                item={{
                  id: slug,
                  name,
                  division: Div,
                  url: path,
                  ...(image ? { image } : {}),
                }}
                className="!px-5 !py-3 !text-sm"
              />
            </div>

            <Button
              href={`/contact?request=spec-sheet&product=${slug}`}
              variant="navy-outline"
              className="mt-3 !py-2.5"
            >
              <FileText size={16} aria-hidden /> Request spec sheet (PDF)
            </Button>
          </div>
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
          <SectionHeading
            align="left"
            eyebrow="Keep Exploring"
            title={relatedTitle}
          />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <DivisionCard
                  division={division}
                  href={`${basePath}/${r.slug}`}
                  name={r.name}
                  text={r.text}
                  image={r.image}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand
        division={divisionName}
        title={`Interested in ${name}?`}
        text="Request a quote with your quantity, packing and destination — we reply within 24 hours."
        quoteHref={`/contact?product=${slug}&division=${division}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </div>
  );
}
