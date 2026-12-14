"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { catalogueHref, divisions } from "@/data/nav";
import { packaging } from "@/data/packaging";

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div
      id="mega-products"
      role="region"
      aria-label="Products"
      className="absolute inset-x-0 top-full border-t border-white/10 bg-cream shadow-[0_30px_60px_-30px_rgba(15,42,68,.5)]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-3 gap-8 px-6 py-8">
        {divisions.map((d) => (
          <div key={d.key} className="flex gap-5">
            <Link
              href={d.href}
              onClick={onNavigate}
              className="group relative hidden h-36 w-32 shrink-0 overflow-hidden rounded-[14px] lg:block"
              tabIndex={-1}
              aria-hidden
            >
              <Image
                src={d.image}
                alt=""
                fill
                sizes="128px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </Link>
            <div>
              <Link
                href={d.href}
                onClick={onNavigate}
                className="font-display text-lg font-bold text-navy hover:text-leather"
              >
                {d.label}
              </Link>
              <ul className="mt-3 space-y-1.5">
                {d.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="text-sm text-ink/75 transition-colors hover:text-navy hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-navy">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-3 text-sm">
          <Link href="/products" onClick={onNavigate} className="inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-soft">
            View full catalogue <ArrowRight size={16} aria-hidden />
          </Link>
          <span className="flex items-center gap-4 text-cream/85">
            Packaging:
            {packaging.map((p) => (
              <Link key={p.slug} href={`/private-label#pack-${p.slug}`} onClick={onNavigate} className="hover:text-gold">
                {p.name}
              </Link>
            ))}
          </span>
          <Link href={catalogueHref} onClick={onNavigate} className="inline-flex items-center gap-2 text-cream/85 hover:text-cream">
            <FileText size={16} aria-hidden /> Request PDF catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
