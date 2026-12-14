"use client";
import { BLUR } from "@/lib/images";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

export type GalleryImage = { src: string; thumb: string; full: string };
const Lightbox = dynamic(() => import("./ProductLightbox"), { ssr: false });

export function ProductGallery({ name, colour, images }: { name: string; colour: string; images: GalleryImage[] }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const touch = useRef<{ x: number; moved: boolean } | null>(null);
  const idx = Math.min(i, images.length - 1);
  const go = (d: number) => setI((idx + d + images.length) % images.length);
  const label = colour && colour !== "Standard" ? `${name} — ${colour}` : name;

  return (
    <div className="min-w-0">
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden rounded-[14px] bg-white shadow-sm"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onPointerLeave={() => setZoom(null)}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, moved: false })}
        onTouchEnd={(e) => {
          const t = touch.current;
          if (!t) return;
          const dx = e.changedTouches[0].clientX - t.x;
          if (Math.abs(dx) > 40) {
            go(dx < 0 ? 1 : -1);
            t.moved = true;
          }
        }}
        onClick={() => {
          if (touch.current?.moved) {
            touch.current = null;
            return;
          }
          setLightbox(true);
        }}
      >
        <Image
        placeholder="blur"
        blurDataURL={BLUR}
          key={images[idx].src}
          src={images[idx].src}
          alt={`${label}, view ${idx + 1} of ${images.length}`}
          fill
          priority
          quality={70}
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-contain transition-transform duration-200 ease-out"
          style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-navy-deep/75 px-3 py-1.5 text-xs text-cream">
          <Expand size={14} aria-hidden /> {idx + 1} / {images.length}
        </span>
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
            >
              <ChevronRight aria-hidden />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Product images">
          {images.map((im, n) => (
            <li key={im.thumb} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show image ${n + 1}`}
                aria-current={n === idx}
                className={`relative block h-16 w-16 overflow-hidden rounded-lg border-2 bg-white sm:h-20 sm:w-20 ${n === idx ? "border-gold" : "border-transparent hover:border-navy/30"}`}
              >
                <Image placeholder="blur" blurDataURL={BLUR} src={im.thumb} alt="" fill sizes="80px" quality={50} className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {lightbox && <Lightbox slides={images.map((im, n) => ({ src: im.full, alt: `${label}, view ${n + 1}` }))} index={idx} onClose={() => setLightbox(false)} />}
    </div>
  );
}
