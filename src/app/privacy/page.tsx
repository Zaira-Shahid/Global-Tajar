import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/pages/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Global Tajar collects, uses and protects the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

// TODO(legal-review): written to match what the website actually does today. Have a lawyer review before launch
// (especially GDPR wording for EU buyers, and the registered business details).
const sections: LegalSection[] = [
  { heading: "Who we are", paras: [`${site.name} is a B2B export company based in ${site.location}. You can contact us at ${site.email}.`] },
  {
    heading: "What information we collect",
    items: [
      "Information you send us through our quote, sample, catalogue and private-label forms: name, company, email, phone / WhatsApp number, country, buyer type, products and quantities, shipping details, your message and any file you attach.",
      "Your Inquiry List: the products you add are saved in your own browser (local storage). They are sent to us only when you submit a quote request.",
      "Technical data: your IP address is used to prevent spam and abuse (rate limiting) and is included in the internal notification email for a form submission; our hosting provider also keeps standard server logs.",
      "Analytics data, only if you accept cookies: pages viewed, device and approximate location, collected with Google Analytics 4.",
    ],
  },
  {
    heading: "How we use it",
    items: [
      "To reply to your inquiry, prepare quotations and samples, and manage orders.",
      "To send you an automatic confirmation of your request.",
      "To protect our website and forms from spam and abuse.",
      "To understand how the website is used and improve it (analytics — only with your consent).",
      "To meet legal, accounting and export-documentation obligations.",
    ],
  },
  {
    heading: "Legal bases (for visitors in the EU / UK)",
    items: [
      "Taking steps at your request before a contract (answering your inquiry and quoting).",
      "Our legitimate interests in running a B2B export business and keeping the website secure.",
      "Your consent, for analytics cookies. You can withdraw it at any time by clearing your browser’s site data and choosing Decline on the cookie notice.",
    ],
  },
  {
    heading: "Who we share it with",
    paras: ["We do not sell your information. We use trusted service providers who process it on our behalf:"],
    items: [
      "Resend — to deliver the notification and confirmation emails.",
      "Vercel — website hosting and delivery.",
      "Cloudflare Turnstile — spam protection on our forms.",
      "Google Analytics — website analytics, only if you accept cookies.",
      "WhatsApp (Meta) — only if you choose to contact us there.",
      "Freight forwarders, inspection bodies and manufacturers — only the details needed to fulfil an order you have placed.",
    ],
  },
  { heading: "International transfers", paras: ["We are based in Pakistan and our providers operate in several countries, so your information may be processed outside your country. Where required, we rely on appropriate safeguards."] },
  { heading: "How long we keep it", paras: ["We keep inquiry and order records for as long as needed to deal with your request, maintain our business relationship and meet legal and accounting requirements, then delete or anonymise them. You can ask us to delete your information earlier unless we must keep it by law."] },
  {
    heading: "Your rights",
    paras: [`You can ask us to access, correct or delete your information, restrict or object to its use, or withdraw consent. If you are in the EU / UK you may also complain to your data-protection authority. To exercise any right, email ${site.email}.`],
  },
  {
    heading: "Cookies and similar storage",
    items: [
      "gt-cookie-consent (local storage) — remembers your cookie choice.",
      "gt-inquiry-list (local storage) — keeps your Inquiry List between visits.",
      "gt-last-inquiry (session storage) — lets the thank-you page prefill your WhatsApp message.",
      "Google Analytics cookies — set only after you click Accept.",
      "Cloudflare Turnstile — may use technical storage to tell humans from bots when you use a form.",
    ],
  },
  { heading: "Security", paras: ["We use encrypted connections (HTTPS), validate and limit form submissions, and restrict who can read inquiries. No online service is completely secure, so please do not send sensitive personal or payment information through our forms."] },
  { heading: "Children", paras: ["This website is for business buyers and is not directed at children."] },
  { heading: "Changes to this policy", paras: ["We may update this policy from time to time. The date at the top shows when it was last changed."] },
  { heading: "Contact", paras: [`${site.name}, ${site.location} · ${site.email} · ${site.phone}`] },
];

export default function PrivacyPage() {
  return <LegalPage crumb="Privacy Policy" title="Privacy Policy" updated="13 December 2026" intro="This policy explains what information Global Tajar collects through this website, why, and the choices you have." sections={sections} />;
}
