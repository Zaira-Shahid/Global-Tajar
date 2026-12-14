import { ogImage, ogSize } from "@/lib/og";

export const alt = "Global Tajar leather goods";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Leather Goods", title: "Handcrafted Full-Grain Leather", sub: "Bags, wallets, belts, jackets and corporate gifts. Wholesale, private label and OEM.", accent: "#7A4A2A" });
}
