/** Shopify CDN (old hidesleather.com catalogue). */
export const shop = (file: string, w = 1200) => {
  // Full URLs (CMS uploads or pasted links) pass through, with a size hint where the CDN supports it.
  if (file.startsWith("http")) {
    if (file.includes("cdn.shopify.com")) return `${file.split("?")[0]}?width=${w}`;
    if (file.includes("cdn.sanity.io")) return `${file.split("?")[0]}?w=${w}&auto=format`;
    return file;
  }
  return `https://cdn.shopify.com/s/files/1/0635/8735/2821/${file.startsWith("products/") ? file : "files/" + file}?width=${w}`;
};


// Copies of the photos from the old globaltajar.com site (the domain stopped resolving in Dec 2026).
export const gt = (file: string) => `/images/site/${file}`;

/** Tiny warm-cream placeholder shown while product photos load (used with next/image placeholder="blur"). */
export const BLUR = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzgnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzgnIGZpbGw9JyNlZmU4ZGEnLz48L3N2Zz4=";

/**
 * High-resolution CC0 photos hosted with the site (sources: docs/PHOTO_CREDITS.md). Except the two Khewra mine shots
 * they are illustrative, not pictures of Global Tajar's own goods.
 * TODO(client-photo): replace with the client's product photography.
 */
export const local = (name: string, ext: "jpg" | "jpeg" = "jpg") => `/images/photos/${name}.${ext}`;
export const isIllustrative = (src?: string | null) => !!src && src.includes("/images/photos/") && !src.includes("khewra-mine");
