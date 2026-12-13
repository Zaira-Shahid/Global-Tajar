import { exportDocuments, paymentTerms, shippingTerms } from "@/data/timeline";

/** "Packaging & Shipping" tab content, shared by every product template. */
export function ShippingTab({ packaging }: { packaging: string[] }) {
  return (
    <div className="grid max-w-4xl gap-8 text-sm md:grid-cols-2">
      <div>
        <h3 className="font-display text-lg font-bold">Packaging</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{packaging.map((p) => <li key={p}>{p}</li>)}</ul>
        <h3 className="mt-6 font-display text-lg font-bold">Payment</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{paymentTerms.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold">Shipping terms</h3>
        <ul className="mt-2 space-y-2 text-ink/80">
          {shippingTerms.map((t) => (
            <li key={t.term}><strong className="text-navy">{t.term}</strong> — {t.text}</li>
          ))}
        </ul>
        <h3 className="mt-6 font-display text-lg font-bold">Documents</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">{exportDocuments.map((d) => <li key={d}>{d}</li>)}</ul>
      </div>
    </div>
  );
}
