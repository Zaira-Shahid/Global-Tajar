import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/SectionHeading";
import { BlogList } from "@/components/pages/BlogList";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog — Export Guides, Leather, Rice and Salt",
  description: "Practical guides for buyers sourcing leather goods, Basmati rice and Himalayan salt from Pakistan.",
  alternates: { canonical: "/blog" },
};

export const revalidate = 300;

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} eyebrow="Insights" title="Export guides & news" text="Practical guidance for buyers sourcing from Pakistan." />
      <Section>
        <BlogList posts={posts.map(({ slug, category, title, excerpt, cover, date, readMinutes }) => ({ slug, category, title, excerpt, cover, date, readMinutes }))} />
      </Section>
    </>
  );
}
