import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PackagingCards } from "@/components/pages/PackagingCards";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { getLeather, getRiceVarieties, getSaltCategories } from "@/lib/content";
import { local, shop } from "@/lib/images";

export const metadata: Metadata = {
  title: "Products — Leather, Rice & Himalayan Salt",
  description: "Browse Global Tajar's three export divisions: handcrafted leather goods, premium Basmati and long-grain rice, and Pink Himalayan salt.",
  alternates: { canonical: "/products" },
};

const buildCards = (leatherCount: string, riceCount: number, saltCount: number) => [
  { key: "leather", title: "Leather Goods", href: "/leather", image: shop("MAR07429_1_1_-min_1_1.jpg", 900), text: "Duffles, backpacks, briefcases, totes, wallets, belts, jackets and corporate gifts.", meta: leatherCount, accent: "bg-leather" },
  { key: "rice", title: "Premium Rice", href: "/rice", image: local("rice-white-on-mat"), text: "Super Kernel, 1121 and 1509 Basmati, PK-386, IRRI-6/9 and broken rice.", meta: `${riceCount} varieties · MOQ from 5 MT`, accent: "bg-rice" },
  { key: "salt", title: "Pink Himalayan Salt", href: "/salt", image: local("salt-pink-jar"), text: "Edible grades, black and white salt, lamps, cooking blocks, bath and spa, industrial.", meta: `${saltCount} categories · MOQ from 1 MT`, accent: "bg-salt" },
];
const how = [
  { icon: ClipboardList, title: "Choose products", text: "Add items to your Inquiry List as you browse." },
  { icon: FileText, title: "Request a quote", text: "Send one request for several products — no prices, no cart." },
  { icon: MessageCircle, title: "We reply in 24 hours", text: "MOQ, lead time and specifications for your quantity." },
];

export const revalidate = 300;

export default async function ProductsPage() {
  const [leather, rice, salt] = await Promise.all([getLeather(), getRiceVarieties(), getSaltCategories()]);
  const cards = buildCards(`${leather.categories.length} categories · ${leather.styles.length} styles`, rice.length, salt.length);
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]} eyebrow="Our Catalogue" title="Three divisions, one trusted exporter" text="Everything is quoted to your quantity, specification and destination — wholesale, private label and OEM.">
        <Button href="/contact?request=catalogue">Request Catalogue</Button>
      </PageHero>
      <Section>
        <ul className="grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.key} delay={i * 0.08}>
              <Link href={c.href} data-division={c.key} className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-navy shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <span aria-hidden className={`absolute inset-x-0 top-0 z-10 h-1.5 ${c.accent}`} />
                  <Image src={c.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-2xl font-bold !text-cream">{c.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-cream/75">{c.text}</p>
                  <p className="mt-4 text-xs text-gold">{c.meta}</p>
                  <span className="mt-3 inline-flex items-center gap-2 font-semibold text-gold">
                    Explore <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section id="packaging" className="bg-white">
        <SectionHeading eyebrow="Private Label" title="Packaging Categories" sub="Your brand on boxes, jars and bags, for leather, rice and salt orders." />
        <PackagingCards />
      </Section>
      <Section>
        <SectionHeading eyebrow="How It Works" title="Request, Don't Checkout" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {how.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 0.08} className="rounded-[14px] bg-white p-7 text-center shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                <h.icon size={26} aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{h.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{h.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaBand title="Looking for something not listed?" text="We handle custom orders. Tell us what you need." quoteLabel="Request a Custom Product" />
    </>
  );
}
