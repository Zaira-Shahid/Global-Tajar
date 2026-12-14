import type { Metadata } from "next";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/SectionHeading";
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
      {/* TODO(client-video): add a factory & process video section once the client supplies videos */}
      <CtaBand title="Want to see more?" text="Ask for photos of any product, factory visit details or a full catalogue." quoteHref="/contact?request=catalogue" quoteLabel="Request Catalogue" />
    </>
  );
}
