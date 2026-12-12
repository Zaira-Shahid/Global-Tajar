/** Shopify CDN (old hidesleather.com catalogue). */
export const shop = (file: string, w = 1200) =>
  `https://cdn.shopify.com/s/files/1/0635/8735/2821/${
    file.startsWith("products/") ? file : "files/" + file
  }?width=${w}`;

/** Current globaltajar.com images. */
export const gt = (file: string) => `https://globaltajar.com/images/${file}`;
