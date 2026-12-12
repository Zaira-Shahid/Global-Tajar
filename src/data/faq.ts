// Brief §10 FAQ groups: General, Leather, Rice, Salt, Shipping & Payment.
// Every answer is taken from the current globaltajar.com pages (FAQ, How We Work, Products). Nothing invented.
export type Faq = { q: string; a: string };
export type FaqGroup = { group: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    group: "General",
    items: [
      {
        q: "What is the Minimum Order Quantity (MOQ)?",
        a: "MOQs vary by product. For Himalayan salt, MOQ starts at 1 metric ton. For leather goods it starts at 100 pieces per style. For Basmati rice it is 5 metric tons. We can sometimes accommodate smaller trial orders — contact us for details.",
      },
      {
        q: "Do you offer product samples before bulk orders?",
        a: "Yes. We provide pre-shipment samples for product approval. Sample costs may be charged depending on the product type but are generally refundable on your first bulk order.",
      },
      {
        q: "Do you do private label / custom branding?",
        a: "Absolutely. Custom packaging, private label branding, OEM manufacturing and customised product specifications are all available for qualifying orders.",
      },
      {
        q: "How quickly will you reply to my inquiry?",
        a: "Our team responds within 24 hours with MOQ, packaging options, shipping terms, lead time and payment terms tailored to your requirements.",
      },
    ],
  },
  {
    group: "Leather",
    items: [
      {
        q: "What is the MOQ for leather goods?",
        a: "Leather goods start at 100 pieces per style. Custom colours, logo embossing and packaging are available for qualifying orders.",
      },
      {
        q: "Where is your leather manufactured?",
        a: "Our leather goods are manufactured in Sialkot and Lahore with partner factories, for buyers in the EU, USA and Gulf markets.",
      },
    ],
  },
  {
    group: "Rice",
    items: [
      {
        q: "What is the MOQ for rice?",
        a: "Basmati rice starts at 5 metric tons. IRRI-6 long-grain white starts at 10 metric tons.",
      },
      {
        q: "Which rice varieties do you export?",
        a: "Super Kernel Basmati, 1121 Basmati, 1509 Basmati, PK-386, IRRI-6 / IRRI-9 and broken rice grades. IRRI-6 is available with 5% or 25% brokens.",
      },
    ],
  },
  {
    group: "Salt",
    items: [
      {
        q: "What are the MOQs for salt products?",
        a: "Bulk salt starts at 1 metric ton, salt lamps at 500 pieces and retail jar packs at 2,000 units.",
      },
      {
        q: "Where does your Himalayan salt come from?",
        a: "Directly from the Khewra Salt Mines in Pakistan's Punjab — the world's largest salt deposit source of Himalayan pink salt.",
      },
    ],
  },
  {
    group: "Shipping & Payment",
    items: [
      {
        q: "What shipping terms do you offer?",
        a: "We offer EXW, FOB (Karachi or Lahore) and CIF terms, and assist with full door-to-door logistics on request. Every shipment comes with complete documentation: commercial invoice, packing list, bill of lading / airway bill, certificate of origin and health certificates where required.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept T/T (telegraphic transfer) and Letter of Credit (L/C). Payment terms are typically 30% advance and 70% before shipment, or as agreed in the contract.",
      },
      {
        q: "Is third-party inspection available?",
        a: "Yes. Every order undergoes pre-shipment inspection, and third-party inspection by SGS, Bureau Veritas or Intertek is available on request, with a quality report and photos shared before dispatch.",
      },
    ],
  },
];

/** The five questions shown on the home page (brief §5 #16). */
const homeQuestions = [
  "What is the Minimum Order Quantity (MOQ)?",
  "Do you offer product samples before bulk orders?",
  "What shipping terms do you offer?",
  "Do you do private label / custom branding?",
  "What payment methods do you accept?",
];
export const homeFaq: Faq[] = homeQuestions.map((q) => {
  const f = faqGroups.flatMap((g) => g.items).find((i) => i.q === q);
  if (!f) throw new Error(`homeFaq: missing "${q}"`);
  return f;
});
