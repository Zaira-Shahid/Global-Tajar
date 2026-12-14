// Kept separate so the client-side gallery does not bundle the product catalogue.
export const galleryCategories = ["Leather", "Rice", "Salt", "Team", "Trade shows", "Shipping"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryItem = { id: string; src: string; full: string; alt: string; category: GalleryCategory; caption: string; ratio: "square" | "tall" | "wide" };
