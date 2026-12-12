"use client";
import Image from "next/image";
import { Eye } from "lucide-react";
import { colourHex } from "@/data/colours";
import type { FeaturedLeather } from "@/data/featured-leather";
import { absUrl } from "@/lib/urls";
import { AddToInquiryButton } from "@/components/inquiry/AddToInquiryButton";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";

export const productPath = (p: FeaturedLeather) => `/leather/${p.categorySlug}/${p.slug}`;

export function ColourDots({ colours }: { colours: string[] }) {
  return (
    <ul className="flex items-center gap-1.5" aria-label="Available colours">
      {colours.map((c) => (
        <li key={c}>
          <span
            title={c}
            role="img"
            aria-label={c}
            className="block h-3.5 w-3.5 rounded-full border border-black/15"
            style={{ background: colourHex[c.toLowerCase()] ?? "#b8895a" }}
          />
        </li>
      ))}
    </ul>
  );
}

export function ProductCard({ product, onQuickView }: { product: FeaturedLeather; onQuickView: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-sm transition-shadow duration-300 hover:shadow-[var(--shadow-card)]">
      <button
        type="button"
        onClick={onQuickView}
        aria-label={`Quick view: ${product.name}`}
        className="relative block aspect-square w-full overflow-hidden bg-[#f1ece2]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 80vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <Image
          src={product.hover}
          alt=""
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 80vw"
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <Eye size={14} aria-hidden /> Quick View
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-leather">{product.category}</p>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug">{product.name}</h3>
        </div>
        <ColourDots colours={product.colours} />
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <AddToInquiryButton
            compact
            item={{ id: product.slug, name: product.name, division: "Leather", url: productPath(product), image: product.image }}
          />
          <WhatsAppButton product={product.name} division="Leather" url={absUrl(productPath(product))} />
        </div>
      </div>
    </article>
  );
}
