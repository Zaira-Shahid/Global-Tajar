import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InquiryListView } from "@/components/inquiry/InquiryListView";

export const metadata: Metadata = {
  title: "Your Inquiry List",
  description: "Review the products you selected and send one quote request to Global Tajar.",
  robots: { index: false },
  alternates: { canonical: "/inquiry-list" },
};

export default function InquiryListPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-6 md:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Inquiry List" }]} />
      <h1 className="mt-6 font-display text-4xl font-bold md:text-5xl">Your inquiry list</h1>
      <p className="mb-10 mt-3 max-w-2xl text-ink/75">Collect several products and request one quote — no prices, no cart, no payment.</p>
      <InquiryListView siteKey={process.env.TURNSTILE_SITE_KEY} />
    </div>
  );
}
