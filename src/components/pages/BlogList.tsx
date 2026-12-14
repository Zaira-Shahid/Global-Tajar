"use client";
import { BLUR } from "@/lib/images";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogCategories, type Post } from "@/data/posts";

export type PostCard = Pick<Post, "slug" | "category" | "title" | "excerpt" | "cover" | "date" | "readMinutes">;
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function BlogList({ posts }: { posts: PostCard[] }) {
  const [cat, setCat] = useState<string>("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap justify-center gap-2">
        {["All", ...blogCategories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "border-navy bg-navy text-cream" : "border-navy/30 text-navy hover:bg-navy/5"}`}>
            {c}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mx-auto mt-12 max-w-md rounded-[14px] bg-white p-8 text-center text-ink/75 shadow-sm">No articles in this category yet — check back soon.</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <article className="h-full">
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-sm transition-shadow hover:shadow-[var(--shadow-card)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#f1ece2]">
                    <Image placeholder="blur" blurDataURL={BLUR} src={p.cover} alt="" fill priority={i < 3} sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7a5f1a]">{p.category}</p>
                    <h2 className="mt-2 font-display text-xl font-bold leading-snug group-hover:underline">{p.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-ink/75">{p.excerpt}</p>
                    <p className="mt-4 text-xs text-ink/70">
                      {fmt(p.date)} · {p.readMinutes} min read
                    </p>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
