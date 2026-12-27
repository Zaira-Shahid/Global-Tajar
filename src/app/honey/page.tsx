
import type { Metadata } from "next";
import Link from "next/link";
import { Boxes, MapPin, ScanSearch, Weight } from "lucide-react";
import { DivisionCard } from "@/components/division/DivisionCard";
import { DivisionHero } from "@/components/division/DivisionHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { honeyProducts, honeySpecRows } from "@/data/honey";

export const metadata: Metadata = {
  title: "Natural Honey Exporter | Global Tajar",
  description:
    "Explore Sidr, Acacia, Wildflower, Wild Forest, Orange Blossom and Mountain Honey varieties for wholesale and export from Pakistan.",
  alternates: { canonical: "/honey" },
};

const intro = [
  {
    icon: MapPin,
    title: "Floral Varieties",
    text: "Explore different honey varieties associated with distinctive floral sources.",
  },
  {
    icon: ScanSearch,
    title: "Quality Information",
    text: "Product origin, harvest details and laboratory specifications can be confirmed on request.",
  },
  {
    icon: Boxes,
    title: "Export Packaging",
    text: "Retail jars, bulk food-grade containers and private-label packaging options.",
  },
];

export default function HoneyPage() {
  const table = honeyProducts.map((v) => ({
    v,
    rows: honeySpecRows(v),
  }));

  const labels = table[0].rows
    .map((r) => r.label)
    .filter((_, i) =>
      table.some((t) => t.rows[i].value !== "On request"),
    );

  return (
    <div data-division="honey">
      <DivisionHero
        division="honey"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Natural Honey" },
        ]}
        eyebrow="Honey Division"
        title="Natural Honey Varieties for Global Markets"
        text="Explore Sidr, Acacia, Wildflower, Wild Forest, Orange Blossom and Mountain Honey. Wholesale and export enquiries are welcome."
        image={honeyProducts[0].image}
        imageAlt="Sidr honey"
        quoteLabel="Get Honey Quote"
        waDivision="Natural Honey"
      />

      <Section>
        <SectionHeading
          eyebrow="Our Honey"
          title="Quality and Variety"
          sub="Explore our selection of floral honey varieties with product information and export options."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {intro.map((it, i) => (
            <Reveal
              as="li"
              key={it.title}
              delay={i * 0.08}
              className="rounded-[14px] bg-white p-7 shadow-sm"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                <it.icon size={26} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {it.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="varieties" className="bg-white">
        <SectionHeading
          eyebrow="Our Products"
          title="Explore Honey Varieties"
          sub="Discover our honey selection. Product details and specifications are confirmed with the supplier."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {honeyProducts.map((v, i) => (
            <Reveal
              as="li"
              key={v.slug}
              delay={(i % 3) * 0.06}
            >
              <DivisionCard
                division="honey"
                href={`/honey/${v.slug}`}
                name={v.name}
                text={v.tagline}
                image={v.image}
                chips={v.types}
                meta={`MOQ ${v.specs.moq}`}
              />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="compare">
        <SectionHeading
          eyebrow="Specifications"
          title="Compare Honey Varieties"
          sub="Available product information. Final specifications are confirmed on quotation."
        />
        <div
          className="mt-10 overflow-x-auto rounded-[14px] bg-white shadow-sm"
          tabIndex={0}
          role="region"
          aria-label="Honey variety comparison table"
        >
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy text-cream">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-navy px-4 py-3 font-semibold"
                >
                  Specification
                </th>
                {table.map(({ v }) => (
                  <th
                    key={v.slug}
                    scope="col"
                    className="px-4 py-3 font-semibold"
                  >
                    <Link
                      href={`/honey/${v.slug}`}
                      className="underline-offset-2 hover:underline"
                    >
                      {v.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label) => (
                <tr
                  key={label}
                  className="border-t border-black/10 align-top"
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-white px-4 py-3 font-semibold text-navy"
                  >
                    {label}
                  </th>
                  {table.map(({ v, rows }) => {
                    const val = rows.find(
                      (r) => r.label === label,
                    )!.value;

                    return (
                      <td
                        key={v.slug}
                        className={`px-4 py-3 ${
                          val === "On request"
                            ? "text-ink/70"
                            : "text-ink/85"
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink/70">
          Floral origin, harvest details, laboratory reports and available
          quantities are confirmed on request.
        </p>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Packaging"
          title="Honey Packing Options"
          sub="Packaging requirements can be discussed according to your market and order."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Retail Packaging",
              items: ["Retail jars", "Glass bottles", "Custom sizes on request"],
              icon: Weight,
            },
            {
              title: "Bulk Packaging",
              items: [
                "Food-grade containers",
                "Bulk honey supply",
                "Export packing on request",
              ],
              icon: Boxes,
            },
            {
              title: "Private Label",
              items: [
                "Custom branding",
                "Custom labels",
                "Packaging consultation",
              ],
              icon: MapPin,
            },
          ].map((p) => (
            <li
              key={p.title}
              className="rounded-[14px] bg-cream p-6"
            >
              <p.icon aria-hidden className="text-[var(--accent-text)]" />
              <h3 className="mt-3 font-display text-lg font-bold">
                {p.title}
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/80">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-[14px] border-2 border-gold/60 bg-white p-8 text-center shadow-[var(--shadow-card)]">
          <Eyebrow>Wholesale Terms</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold">
            Minimum Order Quantity
          </h2>
          <p className="mt-3 font-display text-4xl font-bold text-[var(--accent-text)]">
            On Request
          </p>
          <p className="mt-2 text-sm text-ink/75">
            Order quantities, availability, samples and delivery terms are
            confirmed according to your requirements.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact?division=honey">
              Get Honey Quote
            </Button>
            <WhatsAppButton
              division="Natural Honey"
              className="!px-6 !py-3 !text-sm"
            />
          </div>
        </div>
      </Section>

      <CtaBand
        division="Natural Honey"
        title="Source Natural Honey from Global Tajar"
        text="Tell us your preferred honey variety, quantity, packaging and destination market. Our team will assist with your enquiry."
        quoteHref="/contact?division=honey"
        quoteLabel="Get Honey Quote"
      />
    </div>
  );
}
