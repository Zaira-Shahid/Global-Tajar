"use client";
import { BLUR } from "@/lib/images";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/data/gallery-types";

const Lightbox = dynamic(() => import("@/components/home/CertLightbox"), { ssr: false });
const PAGE = 16;
const aspect = { square: "aspect-square", tall: "aspect-[3/4]", wide: "aspect-[4/3]" } as const;

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [cat, setCat] = useState<GalleryCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const all = useMemo(() => (cat === "All" ? items : items.filter((i) => i.category === cat)), [items, cat]);
  const shown = all.slice(0, limit);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of items) m.set(i.category, (m.get(i.category) ?? 0) + 1);
    return m;
  }, [items]);
  const chips: (GalleryCategory | "All")[] = ["All", ...galleryCategories.filter((c) => counts.has(c))];

  return (
    <div>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2">
        {chips.map((c) => {
          const n = c === "All" ? items.length : (counts.get(c) ?? 0);
          return (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => {
                setCat(c);
                setLimit(PAGE);
              }}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "border-navy bg-navy text-cream" : "border-navy/30 text-navy hover:bg-navy/5"}`}
            >
              {c} ({n})
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <div className="mx-auto mt-12 max-w-md rounded-[14px] bg-white p-10 text-center shadow-sm">
          <p className="font-display text-xl font-bold text-navy">Photos coming soon</p>
          <p className="mt-2 text-sm text-ink/75">We will add {cat.toLowerCase()} photos and videos here as soon as they are available.</p>
        </div>
      ) : (
        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-4 [&>li]:mb-4">
          {shown.map((it, i) => (
            <li key={it.id} className="break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${it.caption}`} className={`group relative block w-full overflow-hidden rounded-[14px] bg-[#f1ece2] ${aspect[it.ratio]}`}>
                <Image placeholder="blur" blurDataURL={BLUR} src={it.src} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-navy-deep/90 to-transparent p-3 pt-8 text-xs text-cream transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">{it.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {all.length > shown.length && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="rounded-full border border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
            Show more photos ({all.length - shown.length} left)
          </button>
        </div>
      )}
      {open !== null && <Lightbox slides={shown.map((s) => ({ src: s.full, alt: s.alt }))} index={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
