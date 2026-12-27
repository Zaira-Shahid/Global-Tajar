
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { waLink } from "@/lib/whatsapp";

const bg = {
  rice: "from-[#1f2f12] to-navy-deep",
  salt: "from-[#3a1c24] to-navy-deep",
  honey: "from-[#5a390d] to-navy-deep",
} as const;

/** Division landing hero. */
export function DivisionHero({
  division,
  crumbs,
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  quoteLabel,
  waDivision,
}: {
  division: "rice" | "salt" | "honey";
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  text: string;
  image: string | null;
  imageAlt: string;
  quoteLabel: string;
  waDivision: string;
}) {
  return (
    <section
      className={`bg-gradient-to-br ${bg[division]} py-14 md:py-20`}
      aria-label={eyebrow}
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 md:px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Breadcrumbs onDark items={crumbs} />
          <Eyebrow onDark className="mt-8">{eyebrow}</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight !text-cream md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?division=${division}`}>
              {quoteLabel}
            </Button>
            <Button href={waLink(undefined, waDivision)} variant="whatsapp">
              <MessageCircle size={18} aria-hidden /> WhatsApp
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] shadow-[var(--shadow-card)]">
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          ) : (
            <Placeholder label={imageAlt} division={division} />
          )}
        </div>
      </div>
    </section>
  );
}
