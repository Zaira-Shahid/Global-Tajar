"use client";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { divisionLabel, unitFor, useInquiry, type InquiryItem } from "@/lib/inquiry-store";

export function InquiryItems({ items }: { items: InquiryItem[] }) {
  const setQty = useInquiry((s) => s.setQty);
  const remove = useInquiry((s) => s.remove);
  return (
    <ul className="divide-y divide-black/10">
      {items.map((i) => (
        <li key={i.id} className="flex gap-3 py-4">
          <Link href={i.url} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f1ece2]">
            {i.image && <Image src={i.image} alt="" fill sizes="64px" className="object-cover" />}
          </Link>
          <div className="min-w-0 flex-1">
            <Link href={i.url} className="block truncate font-display text-base font-bold text-navy hover:underline">
              {i.name}
            </Link>
            <p className="text-xs text-ink/70">{divisionLabel[i.division]}</p>
            <div className="mt-2 flex items-center gap-2">
              <label htmlFor={`qty-${i.id}`} className="sr-only">
                Quantity for {i.name}
              </label>
              <input
                id={`qty-${i.id}`}
                type="number"
                inputMode="numeric"
                min={1}
                value={i.qty}
                onChange={(e) => setQty(i.id, Number(e.target.value))}
                className="w-24 rounded-lg border border-black/25 bg-white px-3 py-1.5 text-sm"
              />
              <span className="text-sm text-ink/70">{unitFor(i.division)}</span>
            </div>
          </div>
          <button type="button" onClick={() => remove(i.id)} aria-label={`Remove ${i.name} from inquiry list`} className="self-start rounded-full p-2 text-ink/60 hover:bg-black/5 hover:text-[#b3261e]">
            <Trash2 size={18} aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}
