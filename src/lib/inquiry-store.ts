import { create } from "zustand";
import { persist } from "zustand/middleware";

export type InquiryItem = {
  id: string;
  name: string;
  division: "Leather" | "Rice" | "Salt";
  url: string;
  image?: string;
  qty: number;
};

type InquiryState = {
  items: InquiryItem[];
  add: (item: Omit<InquiryItem, "qty"> & { qty?: number }) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

// Drawer + /inquiry-list page are built in Phase 6; the store exists now so the header badge works.
export const useInquiry = create<InquiryState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) =>
        set((s) =>
          s.items.some((i) => i.id === item.id)
            ? s
            : { items: [...s.items, { ...item, qty: item.qty ?? 1 }] },
        ),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "gt-inquiry-list", skipHydration: true },
  ),
);
