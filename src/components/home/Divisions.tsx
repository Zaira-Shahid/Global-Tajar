
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "./TiltCard";
import { local, shop } from "@/lib/images";

const cards = [
  {
    key: "leather",
    title: "Leather Goods",
    text: "Bags, belts, wallets, jackets and corporate gifts — manufactured in Sialkot & Lahore for EU, USA and Gulf markets.",
    href: "/leather",
    image: shop("DSC04018_1_-min_1.jpg", 1200),
    contain: true,
    accent: "bg-leather",
  },
  {
    key: "rice",
    title: "Premium Rice",
    text: "Super Kernel Basmati, 1121, 1509 and IRRI grades — milled, sorted and packed to international standards.",
    href: "/rice",
    image: local("rice-white-on-mat"),
    contain: false,
    accent: "bg-rice",
  },
  {
    key: "salt",
    title: "Pink Himalayan Salt",
    text: "100% natural Khewra salt in culinary, bulk, spa and décor grades — straight from the Khewra Salt Mines.",
    href: "/salt",
    image: local("salt-pink-jar"),
    contain: false,
    accent: "bg-salt",
  },
  {
    key: "honey",
    title: "Natural Honey",
    text: "A selection of floral honey varieties, including Sidr, Acacia, Wildflower and Mountain Honey for wholesale and export.",
    href: "/honey",
    image: local("sidr-honey"),
    contain: false,
    accent: "bg-[#d99a24]",
  },
];

export function Divisions() {
  return (
    <Section id="divisions">
      <SectionHeading
        eyebrow="Our Products"
        title="Four Divisions. One Trusted Exporter."
        sub="Each category is manufactured to international standards and exported with full documentation and compliance."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.key} delay={i * 0.08}>
            <TiltCard>
              <Link
                href={c.href}
                data-division={c.key}
                className="group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[14px] bg-navy shadow-[var(--shadow-card)]"
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 z-10 h-1.5 ${c.accent}`}
                />
                <div
                  className={`relative h-72 overflow-hidden ${
                    c.contain ? "bg-white" : "bg-navy-deep"
                  }`}
                >
                  <Image
                    src={c.image}
                    alt={`${c.title} — Global Tajar`}
                    fill
                    sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw"
                    className={`transition-transform duration-700 ease-out group-hover:scale-110 ${
                      c.contain ? "object-contain p-4" : "object-cover"
                    }`}
                  />
                  {!c.contain && (
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold !text-cream">
                    {c.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/75">
                    {c.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-gold">
                    Explore
                    <ArrowRight
                      size={18}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
