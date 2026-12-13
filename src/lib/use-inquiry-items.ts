"use client";
import { useEffect, useState } from "react";
import { useInquiry } from "@/lib/inquiry-store";

/** Inquiry items from the persisted store, safe to render (returns [] until localStorage has been read). */
export function useInquiryItems() {
  const items = useInquiry((s) => s.items);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    useInquiry.persist.rehydrate();
    setHydrated(true);
  }, []);
  return { items: hydrated ? items : [], hydrated };
}
