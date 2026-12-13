import type { Metadata } from "next";
import { ThankYou } from "@/components/inquiry/ThankYou";

export const metadata: Metadata = {
  title: "Thank you — request received",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
