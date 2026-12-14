import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { packaging } from "@/data/packaging";
import { local } from "@/lib/images";
import { absUrl } from "@/lib/urls";
import { waLink } from "@/lib/whatsapp";

export function PackagingCards() {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-3">
      {packaging.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={i * 0.08} className="flex flex-col overflow-hidden rounded-[14px] bg-cream shadow-sm">
          <div id={`pack-${p.slug}`} className="relative aspect-[4/3] scroll-mt-32">
            <Image src={local(p.photo)} alt={`${p.name} (illustrative example)`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
            <span className="absolute bottom-2 right-2 rounded-full bg-navy-deep/75 px-3 py-1 text-xs text-cream">Illustrative photo</span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <ul className="mt-3 flex-1 list-disc space-y-1.5 pl-5 text-sm text-ink/80">
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href="/private-label#start" className="!px-4 !py-2 !text-sm">Get a Quote</Button>
              <a href={waLink(p.name, "Private Label", absUrl(`/private-label#pack-${p.slug}`))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy/30 px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
                <MessageCircle size={16} aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
