import { ogImage, ogSize } from "@/lib/og";

export const alt = "Global Tajar — Pakistan B2B exporter of leather goods, rice and Himalayan salt";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "B2B Export Company", title: "Connecting Pakistan to the World", sub: "Leather goods, premium rice and Pink Himalayan salt — exported to 40+ countries.", accent: "#C8A24A" });
}
