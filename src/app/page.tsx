import { getCertifications, getFaq, getFeaturedLeather, getPosts, getRiceVarieties, getSettings, getTeam, getTestimonials } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { Divisions } from "@/components/home/Divisions";
import { FeaturedLeather } from "@/components/home/FeaturedLeather";
import { RiceShowcase } from "@/components/home/RiceShowcase";
import { SaltShowcase } from "@/components/home/SaltShowcase";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowWeWork } from "@/components/home/HowWeWork";
import { PrivateLabel } from "@/components/home/PrivateLabel";
import { GlobalReach } from "@/components/home/GlobalReach";
import { Certifications } from "@/components/home/Certifications";
import { LeadershipPreview } from "@/components/home/LeadershipPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { LatestPosts } from "@/components/home/LatestPosts";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { FinalCta } from "@/components/home/FinalCta";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Global Tajar | Leather, Rice & Himalayan Salt Exporter" },
  description: "Pakistan B2B exporter of handcrafted leather goods, premium Basmati rice and Pink Himalayan salt to 40+ countries. Wholesale, private label and OEM.",
  alternates: { canonical: "/" },
};

export const revalidate = 300;

export default async function Home() {
  const [featured, rice, { ceo, team }, faq, posts, certifications, testimonials, settings] = await Promise.all([
    getFeaturedLeather(), getRiceVarieties(), getTeam(), getFaq(), getPosts(), getCertifications(), getTestimonials(), getSettings(),
  ]);
  return (
    <>
      <Hero />
      <StatsBar stats={settings.stats} />
      <Divisions />
      <FeaturedLeather products={featured} />
      <RiceShowcase varieties={rice.filter((v) => v.home)} />
      <SaltShowcase />
      <AboutTeaser />
      <WhyChooseUs />
      <HowWeWork />
      <PrivateLabel />
      <GlobalReach />
      <Certifications items={certifications} />
      <LeadershipPreview ceo={ceo} team={team} />
      <Testimonials items={testimonials} />
      <LatestPosts posts={posts.slice(0, 3)} />
      <FaqAccordion items={faq.home} />
      <FinalCta />
    </>
  );
}
