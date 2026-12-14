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

/** Current globaltajar.com images. */
export const gt = (file: string) => `https://globaltajar.com/images/${file}`;

/** Tiny warm-cream placeholder shown while product photos load (used with next/image placeholder="blur"). */
export const BLUR = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzgnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzgnIGZpbGw9JyNlZmU4ZGEnLz48L3N2Zz4=";
