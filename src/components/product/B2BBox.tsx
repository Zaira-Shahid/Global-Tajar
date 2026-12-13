import { ClipboardCheck } from "lucide-react";
import type { B2B } from "@/data/leather";

/** The B2B box shown instead of a price: MOQ, lead time, customisation, packaging, samples. */
export function B2BBox({ b2b }: { b2b: B2B }) {
  const rows: [string, string][] = [
    ["MOQ", b2b.moq],
    ["Lead time", b2b.leadTime],
    ["Samples", b2b.sample ? "Available on request" : "On request"],
    ["Customisation", b2b.customisation.join(" · ")],
    ["Packaging", b2b.packaging.join(" · ")],
  ];
  return (
    <section aria-label="Wholesale information" className="rounded-[14px] border-2 border-gold/60 bg-white p-5">
      <h2 className="flex items-center gap-2 font-display text-lg font-bold">
        <ClipboardCheck size={20} aria-hidden className="text-gold" /> Wholesale &amp; private label
      </h2>
      <dl className="mt-3 space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="font-semibold text-navy">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
