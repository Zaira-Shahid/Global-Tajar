import { ogImage, ogSize } from "@/lib/og";

export const alt = "Global Tajar premium rice";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Rice Division", title: "Premium Basmati & Long-Grain Rice", sub: "Super Kernel, 1121 and 1509 Basmati — Punjab-grown, export-packed. MOQ from 5 MT.", accent: "#5E7F3A" });
}
