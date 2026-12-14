"use client";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickView } from "@/components/product/QuickView";
import type { FeaturedLeather as P } from "@/data/featured-leather";

export function FeaturedLeather({ products: featuredLeather }: { products: P[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", dragFree: false, containScroll: "trimSnaps" });
  const [canPrev, setPrev] = useState(false);
  const [canNext, setNext] = useState(true);
  const [quick, setQuick] = useState<P | null>(null);

  const sync = useCallback(() => {
    if (!embla) return;
    setPrev(embla.canScrollPrev());
    setNext(embla.canScrollNext());
  }, [embla]);
  useEffect(() => {
    if (!embla) return;
    sync();
    embla.on("select", sync).on("reInit", sync);
    return () => {
      embla.off("select", sync).off("reInit", sync);
    };
  }, [embla, sync]);

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-navy text-navy transition-colors hover:bg-navy hover:text-cream disabled:pointer-events-none disabled:opacity-30";

  return (
    <Section id="leather" className="bg-white">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading align="left" eyebrow="Leather Goods" title="Handcrafted Full-Grain Leather" sub="A selection from our catalogue — every style available in custom colours, with your logo and packaging." />
        <div className="flex gap-2">
          <button type="button" aria-label="Previous products" className={arrow} disabled={!canPrev} onClick={() => embla?.scrollPrev()}>
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" aria-label="Next products" className={arrow} disabled={!canNext} onClick={() => embla?.scrollNext()}>
            <ChevronRight aria-hidden />
          </button>
        </div>
      </div>
      <Reveal className="mt-12">
        <div dir="ltr" ref={emblaRef} className="-mx-5 overflow-hidden px-5 md:mx-0 md:px-0" aria-roledescription="carousel" aria-label="Featured leather products">
          <ul className="flex gap-5 pb-8">
            {featuredLeather.map((p, i) => (
              <li
                key={p.slug}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${featuredLeather.length}`}
                className="min-w-0 shrink-0 basis-[80%] sm:basis-[45%] lg:basis-[24%]"
              >
                <ProductCard product={p} onQuickView={() => setQuick(p)} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Button href="/leather">Browse Leather Catalogue</Button>
        <Button href="/contact" variant="navy-outline">
          Get a Quote
        </Button>
      </div>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </Section>
  );
}
