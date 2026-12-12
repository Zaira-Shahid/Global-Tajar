"use client";
import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import clsx from "clsx";
import { useInquiry, type InquiryItem } from "@/lib/inquiry-store";

export function AddToInquiryButton({
  item,
  className,
  compact = false,
}: {
  item: Omit<InquiryItem, "qty">;
  className?: string;
  compact?: boolean;
}) {
  const add = useInquiry((s) => s.add);
  const inList = useInquiry((s) => s.items.some((i) => i.id === item.id));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const added = mounted && inList;
  return (
    <button
      type="button"
      onClick={() => add(item)}
      aria-label={added ? `${item.name} is in your inquiry list` : `Add ${item.name} to inquiry list`}
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors",
        added ? "border-rice bg-rice text-white" : "border-navy text-navy hover:bg-navy hover:text-cream",
        className,
      )}
    >
      {added ? <Check size={14} aria-hidden /> : <Plus size={14} aria-hidden />}
      {added ? "In list" : compact ? "Inquiry" : "Add to Inquiry List"}
    </button>
  );
}
