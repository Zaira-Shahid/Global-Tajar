
import { BLUR } from "@/lib/images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Placeholder } from "@/components/ui/Placeholder";

/** Card for a rice variety, salt category or honey product. */
export function DivisionCard({
  division,
  href,
  name,
  text,
  image,
  chips = [],
  meta,
  headingLevel = 3,
}: {
  division: "rice" | "salt" | "honey";
  href: string;
  name: string;
  text: string;
  image: string | null;
  chips?: string[];
  meta?: string;
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as "h2" | "h3";

  return (
    <Link
      href={href}
      data-division={division}
      className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-sm transition-shadow hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[var(--accent)]"
        />
        {image ? (
          <Image
            placeholder="blur"
            blurDataURL={BLUR}
            src={image}
            alt=""
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <Placeholder label={name} division={division} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <H className="font-display text-xl font-bold">{name}</H>
        <p className="mt-2 text-sm text-ink/75">{text}</p>

        {chips.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-[var(--accent)]/50 px-2.5 py-0.5 text-xs text-[var(--accent-text)]"
              >
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          {meta && <span className="font-medium text-ink/70">{meta}</span>}
          <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)]">
            View
            <ArrowRight
              size={16}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
