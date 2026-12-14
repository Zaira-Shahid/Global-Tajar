"use client";
import { BLUR } from "@/lib/images";
import Image from "next/image";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { AddToInquiryButton } from "@/components/inquiry/AddToInquiryButton";
import { WhatsAppButton } from "@/components/inquiry/WhatsAppButton";
import { absUrl } from "@/lib/urls";
import type { FeaturedLeather } from "@/data/featured-leather";
import { ColourDots, productPath } from "./ProductCard";

export function QuickView({ product, onClose }: { product: FeaturedLeather | null; onClose: () => void }) {
  return (
    <Modal open={!!product} onClose={onClose} label={product ? `Quick view: ${product.name}` : "Quick view"}>
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-[#f1ece2]">
            <Image placeholder="blur" blurDataURL={BLUR} src={product.image} alt={product.name} fill sizes="(min-width:768px) 448px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-leather">{product.category}</p>
            <h3 className="font-display text-2xl font-bold md:text-3xl">{product.name}</h3>
            <ColourDots colours={product.colours} />
            <p className="text-sm text-ink/70">Colours: {product.colours.join(", ")}</p>
            <ul className="space-y-1.5 text-sm text-ink/80">
              <li>• Full-grain leather, made in Pakistan</li>
              <li>• MOQ from 100 pieces per style</li>
              <li>• Logo embossing, colours and packaging on request</li>
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              <Button href={productPath(product)} onClick={onClose} className="!py-2.5">
                View Details
              </Button>
              <Button href={`/contact?product=${product.slug}`} onClick={onClose} variant="navy-outline" className="!py-2.5">
                Get a Quote
              </Button>
              <WhatsAppButton product={product.name} division="Leather" url={absUrl(productPath(product))} className="!px-5 !py-2.5 !text-sm" />
              <AddToInquiryButton
                item={{ id: product.slug, name: product.name, division: "Leather", url: productPath(product), image: product.image }}
                className="!px-5 !py-2.5 !text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
