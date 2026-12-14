import type { Metadata } from "next";
import { Clapperboard } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/pages/GalleryGrid";
import { buildGallery } from "@/data/gallery";
import { getLeather, getTeam } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery — Leather, Rice, Salt and Our Team",
  description: "Photos of Global Tajar's leather goods, Basmati rice, Pink Himalayan salt and team.",
  alternates: { canonical: "/gallery" },
};

export const revalidate = 300;

export default async function GalleryPage() {
  const [{ styles, categories }, { ceo, team }] = await Promise.all([getLeather(), getTeam()]);
  const galleryItems = buildGallery(styles, categories, ceo, team);
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} eyebrow="Factory & Gallery" title="A closer look" text="Products, people and process. Select any photo to enlarge it." />
      <Section>
        <GalleryGrid items={galleryItems} />
      </Section>
      <Section className="bg-white">
        <SectionHeading eyebrow="Video" title="Factory & Process Videos" />
        {/* TODO(client-video): lazy-loaded YouTube / Vimeo embeds once the client supplies factory-tour videos */}
        <div className="mx-auto mt-10 flex aspect-video max-w-3xl flex-col items-center justify-center rounded-[14px] bg-navy text-center text-cream">
          <Clapperboard size={40} aria-hidden className="text-gold" />
          <p className="mt-3 font-display text-xl font-bold !text-cream">Factory tour — coming soon</p>
          <p className="mt-1 text-sm text-cream/70">Videos will load here only when played.</p>
        </div>
      </Section>
      <CtaBand title="Want to see more?" text="Ask for photos of any product, factory visit details or a full catalogue." quoteHref="/contact?request=catalogue" quoteLabel="Request Catalogue" />
    </>
  );
}
