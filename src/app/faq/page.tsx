import type { Metadata } from "next";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/SectionHeading";
import { FaqSearch } from "@/components/pages/FaqSearch";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ — MOQ, Samples, Shipping and Payment",
  description: "Answers about minimum order quantities, samples, private label, shipping terms and payment for leather goods, rice and Himalayan salt from Global Tajar.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]} eyebrow="Common Questions" title="Frequently asked questions" text="Search or browse by topic — General, Leather, Rice, Salt, and Shipping & Payment." />
      <Section>
        <FaqSearch groups={faqGroups} />
      </Section>
      <CtaBand title="Didn't find your answer?" text="Ask our export team directly — we reply within 24 hours." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
