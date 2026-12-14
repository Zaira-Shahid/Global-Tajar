import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { getPosts } from "@/lib/content";
import { site } from "@/data/site";
import { absUrl } from "@/lib/urls";
import { clip } from "@/lib/seo";

export const dynamicParams = true; // posts added in the CMS appear without a rebuild; unknown slugs still 404
export const revalidate = 300;
export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));
const findPost = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await findPost(slug);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: clip(p.excerpt),
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, images: [{ url: p.cover }], publishedTime: p.date },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const url = absUrl(`/blog/${p.slug}`);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(p.title);
  const share = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 2);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    image: [p.cover],
    datePublished: p.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-6 md:px-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: p.title }]} />
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5f1a]">{p.category}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-ink/70">
          By {site.name} team · {fmt(p.date)} · {p.readMinutes} min read
        </p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[14px] bg-[#f1ece2]">
          <Image src={p.cover} alt="" fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink/85">
          {p.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="!mt-10 font-display text-2xl font-bold md:text-3xl">{b.text}</h2>
            ) : b.type === "p" ? (
              <p key={i}>{b.text}</p>
            ) : (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ),
          )}
        </div>

        <aside className="mt-12 rounded-[14px] bg-navy p-6 text-cream" aria-label="Related products">
          <h2 className="font-display text-xl font-bold !text-cream">Related</h2>
          <ul className="mt-3 space-y-2">
            {p.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-soft">
                  {r.label} <ArrowRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-10 flex flex-wrap items-center gap-3" aria-label="Share this article">
          <span className="text-sm font-semibold text-navy">Share:</span>
          {share.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.label}`} className="rounded-full border border-navy/30 px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-cream">
              {s.label}
            </a>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-14 border-t border-black/10 pt-8">
            <h2 className="font-display text-xl font-bold">More articles</h2>
            <ul className="mt-4 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/blog/${o.slug}`} className="font-semibold text-navy underline-offset-2 hover:underline">{o.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
      <CtaBand title="Questions about sourcing?" text="Ask our export team — we reply within 24 hours." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
