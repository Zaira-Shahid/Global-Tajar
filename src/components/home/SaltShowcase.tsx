import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { saltTiles } from "@/data/salt";

export function SaltShowcase() {
  return (
    <Section id="salt" className="bg-white">
      <div data-division="salt">
        <SectionHeading
          eyebrow="Pink Himalayan Salt"
          title="From the Khewra Mines to Your Shelf"
          sub="Edible grades, spa and décor products and private-label retail packs. MOQ from 1 MT (lamps 500 pcs · retail jars 2,000 units)."
        />
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-4 [&>*]:mb-5">
          {saltTiles.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 0.06} className="break-inside-avoid">
              <Link
                href={`/salt/${t.category}`}
                className={`group relative block overflow-hidden rounded-[14px] shadow-sm ${t.aspect}`}
              >
                {t.image ? (
                  <Image src={t.image} alt={t.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  /* TODO(client-photo): real photo for this category */
                  <Placeholder label={t.name} division="salt" />
                )}
                {t.image && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/60 to-transparent p-4 pt-12 text-cream">
                    <p className="font-display text-lg font-bold">{t.name}</p>
                    <div className="grid grid-rows-[1fr] transition-all duration-300 md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr]">
                      <p className="overflow-hidden text-xs text-cream/85">{t.caption}</p>
                    </div>
                  </div>
                )}
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-salt" />
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/salt">Explore Salt Range</Button>
          <Button href="/contact?product=pink-himalayan-salt" variant="navy-outline">
            Get a Quote
          </Button>
        </div>
      </div>
    </Section>
  );
}
