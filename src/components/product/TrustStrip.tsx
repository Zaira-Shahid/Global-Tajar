import { Clock, Globe2, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/certifications";
import { site } from "@/data/site";

export function TrustStrip() {
  return (
    <ul className="grid gap-4 rounded-[14px] bg-navy p-6 text-cream sm:grid-cols-3" aria-label="Why buy from Global Tajar">
      <li className="flex items-center gap-3">
        <ShieldCheck aria-hidden className="shrink-0 text-gold" />
        <span className="text-sm">{certifications.slice(0, 3).map((c) => c.name).join(" · ")}</span>
      </li>
      <li className="flex items-center gap-3">
        <Globe2 aria-hidden className="shrink-0 text-gold" />
        <span className="text-sm">Exported to {site.stats.countries}+ countries</span>
      </li>
      <li className="flex items-center gap-3">
        <Clock aria-hidden className="shrink-0 text-gold" />
        <span className="text-sm">Reply within 24 hours</span>
      </li>
    </ul>
  );
}
