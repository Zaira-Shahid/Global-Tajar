"use client";
import { useState } from "react";
import Image from "next/image";
import { ClipboardCheck, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AddToInquiryButton } from "@/components/inquiry/AddToInquiryButton";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { colourHex, swatchFile } from "@/data/colours";
import { shop } from "@/lib/images";
import { ProductGallery, type GalleryImage } from "./ProductGallery";

export type DetailColour = { name: string; images: GalleryImage[] };
export type DetailProps = {
  slug: string;
  name: string;
  division: "Leather";
  category: string;
  short: string;
  colours: DetailColour[];
  sizes: string[];
  keySpecs: { label: string; value: string }[];
  b2b: { moq: string; leadTime: string; sample: boolean; customisation: string[]; packaging: string[] };
  path: string; // /leather/{category}/{slug}
  url: string; // absolute, for WhatsApp
  cover: string; // inquiry thumbnail
};

function Swatch({ name }: { name: string }) {
  const f = swatchFile[name.toLowerCase()];
  return f ? (
    <Image src={shop(f, 64)} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
  ) : (
    <span className="block h-8 w-8 rounded-full border border-black/15" style={{ background: colourHex[name.toLowerCase()] ?? "#b8895a" }} />
  );
}

export function ProductDetail(p: DetailProps) {
  const [ci, setCi] = useState(0);
  const colour = p.colours[ci];
  const hasColours = p.colours.length > 1 || p.colours[0].name !== "Standard";

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
      <ProductGallery key={colour.name} name={p.name} colour={colour.name} images={colour.images} />

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-leather">{p.category}</p>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{p.name}</h1>
        <p className="mt-4 text-ink/75">{p.short}</p>

        {hasColours && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-navy">
              Colour: <span className="font-normal text-ink/70">{colour.name}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Colour">
              {p.colours.map((c, n) => (
                <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={n === ci}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setCi(n)}
                    className={`rounded-full p-1 transition-all ${n === ci ? "ring-2 ring-gold ring-offset-2 ring-offset-cream" : "ring-1 ring-black/10 hover:ring-navy/40"}`}
                  >
                    <Swatch name={c.name} />
                  </button>
              ))}
            </div>
          </div>
        )}

        {p.sizes.length > 0 && (
          <p className="mt-4 text-sm text-ink/75">
            <span className="font-semibold text-navy">Sizes:</span> {p.sizes.join(" · ")}
          </p>
        )}

        <dl className="mt-6 divide-y divide-black/10 rounded-[14px] bg-white px-5 text-sm shadow-sm">
          {p.keySpecs.map((s) => (
            <div key={s.label} className="grid grid-cols-[8rem_1fr] gap-3 py-3">
              <dt className="font-semibold text-navy">{s.label}</dt>
              <dd className="text-ink/80">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* B2B box instead of a price */}
        <section aria-label="Wholesale information" className="mt-6 rounded-[14px] border-2 border-gold/60 bg-white p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold">
            <ClipboardCheck size={20} aria-hidden className="text-gold" /> Wholesale &amp; private label
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="font-semibold text-navy">MOQ</dt>
              <dd>{p.b2b.moq}</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="font-semibold text-navy">Lead time</dt>
              <dd>{p.b2b.leadTime}</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="font-semibold text-navy">Samples</dt>
              <dd>{p.b2b.sample ? "Available on request" : "On request"}</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="font-semibold text-navy">Customisation</dt>
              <dd>{p.b2b.customisation.join(" · ")}</dd>
            </div>
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="font-semibold text-navy">Packaging</dt>
              <dd>{p.b2b.packaging.join(" · ")}</dd>
            </div>
          </dl>
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/contact?product=${p.slug}&division=leather`}>Get a Quote for this product</Button>
          <WhatsAppButton product={p.name} division={p.division} url={p.url} label="WhatsApp" className="!px-5 !py-3 !text-sm" />
          <AddToInquiryButton item={{ id: p.slug, name: p.name, division: p.division, url: p.path, image: p.cover }} className="!px-5 !py-3 !text-sm" />
        </div>
        {/* TODO(client-specsheet): link to a real PDF once spec sheets exist. */}
        <Button href={`/contact?request=spec-sheet&product=${p.slug}`} variant="navy-outline" className="mt-3 !py-2.5">
          <FileText size={16} aria-hidden /> Request spec sheet (PDF)
        </Button>
      </div>
    </div>
  );
}
