import type { LeatherCard } from "@/lib/leather-view";
import { ProductCard } from "./ProductCard";

/** Related styles: scroll-snap row (no JS carousel needed). */
export function RelatedRow({ items }: { items: LeatherCard[] }) {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0" aria-label="Related products">
      {items.map((p) => (
        <li key={p.slug} className="w-[75%] shrink-0 snap-start sm:w-[42%] lg:w-[24%]">
          <ProductCard product={p} linked headingLevel={3} />
        </li>
      ))}
    </ul>
  );
}
