import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
type Teaser = { slug: string; category: string; title: string; cover: string };

export function LatestPosts({ posts: latestPosts }: { posts: Teaser[] }) {
  return (
    <Section id="blog">
      <SectionHeading eyebrow="Insights" title="Export Guides & News" sub="Practical guidance for buyers sourcing from Pakistan." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {latestPosts.map((p, i) => (
          <Reveal key={p.slug} as="article" delay={i * 0.08}>
            <Link href={`/blog/${p.slug}`} className="group block overflow-hidden rounded-[14px] bg-white shadow-sm transition-shadow hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f1ece2]">
                <Image src={p.cover} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7a5f1a]">{p.category}</p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug group-hover:underline">{p.title}</h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button href="/blog" variant="navy-outline">
          Read the Blog
        </Button>
      </div>
    </Section>
  );
}
