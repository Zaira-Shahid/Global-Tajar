import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Division = "Leather" | "Rice" | "Salt" | "Honey";
export type InquiryItem = {
  id: string;
  name: string;
  division: Division;
  url: string;
  image?: string;
  qty: number;
};

/** Quantity unit per division (matches the quote form). */
export const unitFor = (d: Division) =>
  d === "Leather" ? "pcs" : d === "Honey" ? "kg" : "MT";

/** Starting quantity per division. */
export const defaultQty: Record<Division, number> = {
  Leather: 100,
  Rice: 5,
  Salt: 1,
  Honey: 1,
};

export const divisionLabel: Record<Division, string> = {
  Leather: "Leather Goods",
  Rice: "Premium Rice",
  Salt: "Pink Himalayan Salt",
  Honey: "Natural Honey",
};
type InquiryState = {
  items: InquiryItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (item: Omit<InquiryItem, "qty"> & { qty?: number }) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

export const useInquiry = create<InquiryState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (item) =>
        set((s) =>
          s.items.some((i) => i.id === item.id)
            ? s
            : { items: [...s.items, { ...item, qty: item.qty ?? defaultQty[item.division] }] },
        ),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: Number.isFinite(qty) ? Math.max(1, Math.round(qty)) : 1 } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "gt-inquiry-list", skipHydration: true, partialize: (s) => ({ items: s.items }) },
  ),
);

/** "• Name (Division) — 100 pcs" lines, used to prefill the quote form's Products field. */
export const formatProducts = (items: InquiryItem[]) =>
  items.map((i) => `• ${i.name} (${divisionLabel[i.division]}) — ${i.qty} ${unitFor(i.division)}`).join("\n");
