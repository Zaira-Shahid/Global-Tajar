import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/pages/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Global Tajar website. This site is informational; quotes and orders are agreed in writing.",
  alternates: { canonical: "/terms" },
};

// TODO(legal-review): confirm governing law / jurisdiction (Pakistan, Lahore assumed) and the registered company name with a lawyer.
const sections: LegalSection[] = [
  { heading: "About this website", paras: [`This website belongs to ${site.name}, a B2B export company based in ${site.location}. It is an information and inquiry site, not an online shop: it does not show prices, take payments or process orders.`] },
  { heading: "Quotes and orders", items: ["Sending a quote request, sample request or Inquiry List does not create an order or any obligation for either side.", "Prices, MOQ, lead time, packaging and shipping terms are provided in a written quotation or pro-forma invoice.", "An order is binding only when both sides have confirmed it in writing and the agreed payment terms (for example an advance payment) have been met."] },
  { heading: "Product information", paras: ["Specifications, dimensions, colours, MOQ and lead times shown on this website are indicative. Photographs are illustrative, and natural materials such as leather, rice and salt vary from batch to batch. Final specifications are confirmed in your quotation and approved sample."] },
  { heading: "Using the website", items: ["Use the website lawfully and provide accurate information in our forms.", "Do not attempt to disrupt the website, scrape it at scale or submit automated or abusive requests.", "We may block access or remove submissions that breach these terms."] },
  { heading: "Intellectual property", paras: ["The content of this website — texts, photographs, logos and design — belongs to Global Tajar or its licensors. You may view and share pages for your own business evaluation, but you may not copy or reuse the content commercially without our written permission."] },
  { heading: "Links and third-party services", paras: ["This website links to services such as WhatsApp and social-media sharing. We are not responsible for the content or privacy practices of third-party services."] },
  { heading: "Disclaimer and liability", paras: ["The website is provided “as is”. We take care to keep it accurate but do not guarantee it is always complete, current or available. To the extent permitted by law, we are not liable for indirect or consequential loss arising from the use of this website. Nothing in these terms limits liability that cannot be limited by law."] },
  { heading: "Governing law", paras: ["These terms are governed by the laws of Pakistan, and the courts of Lahore have jurisdiction, unless a written contract between us says otherwise."] },
  { heading: "Changes", paras: ["We may update these terms from time to time. The date at the top shows when they were last changed."] },
  { heading: "Contact", paras: [`${site.name}, ${site.location} · ${site.email} · ${site.phone}`] },
];

export default function TermsPage() {
  return <LegalPage crumb="Terms of Use" title="Terms of Use" updated="13 December 2026" intro="Please read these terms before using the Global Tajar website." sections={sections} />;
}
