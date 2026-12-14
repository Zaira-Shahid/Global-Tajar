import { ogImage, ogSize } from "@/lib/og";

export const alt = "Global Tajar Pink Himalayan salt";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Salt Division", title: "Pink Himalayan Salt", sub: "From the Khewra mines: edible grades, lamps, cooking blocks and bath salt. MOQ from 1 MT.", accent: "#D98C8C" });
}
