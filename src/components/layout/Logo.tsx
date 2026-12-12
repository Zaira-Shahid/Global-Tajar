import Image from "next/image";
import Link from "next/link";
import { gt } from "@/lib/images";
import { site } from "@/data/site";

// TODO(client-logo): swap to the supplied SVG. The PNG's green globe is low-contrast on navy,
// so it sits on a cream chip for now.
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className="flex items-center rounded-lg bg-cream px-2 shadow-sm"
    >
      <Image
        src={gt("logo.png")}
        alt={site.name}
        width={168}
        height={56}
        sizes="168px"
        priority
        className={`w-auto transition-all duration-300 ${compact ? "h-11" : "h-14"}`}
      />
    </Link>
  );
}
