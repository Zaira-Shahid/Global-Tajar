// How-we-work steps (home #9 and /how-we-work).
export const processSteps = [
  { title: "Inquiry", text: "Tell us the product, quantity and destination." },
  { title: "Quotation & Samples", text: "Specs, MOQ and lead time confirmed; samples on request." },
  { title: "Order & Production", text: "Contract signed and production scheduled with our partner factories." },
  { title: "QC & Inspection", text: "Pre-shipment checks, with third-party inspection available." },
  { title: "Shipping & Docs", text: "FCL, LCL or air freight with full export documentation." },
  { title: "Delivery & After-sales", text: "Tracked to your port, with support after arrival." },
];

// Company timeline (current About page / brief §10). Each milestone gets a photo in Phase 7. TODO(client-photo)
export const companyTimeline = [
  { year: "2013", title: "Company Founded", text: "Global Tajar established in Lahore with a focus on Himalayan salt exports to Europe." },
  { year: "2015", title: "First EU Container", text: "First full container shipment of pink salt to Germany — our entry into large-scale bulk export." },
  { year: "2017", title: "Leather Division Launch", text: "Expanded into leather goods, partnering with Sialkot manufacturers." },
  { year: "2019", title: "ISO 9001 Certification", text: "Achieved ISO 9001:2015 certification for quality management systems." },
  { year: "2021", title: "Rice Category Added", text: "Launched the premium Basmati rice export vertical." },
  { year: "2025", title: "500+ Buyer Milestone", text: "Crossed 500 active international buyers across 40+ countries. New facility inaugurated in Lahore." },
];

// TODO(client-confirm): "98% on-time delivery" is on the current About page; the brief asks to confirm it.
export const coreValues = [
  { title: "Quality", text: "Every product batch is inspected before shipment. No shortcuts. No compromises." },
  { title: "Integrity", text: "Honest pricing, accurate specs and transparent communication from day one." },
  { title: "Reliability", text: "We deliver on time, every time — 98% on-time delivery." },
  { title: "Sustainability", text: "Responsible sourcing, eco-friendly packaging options and fair trade with suppliers." },
];

// Polished from the current About page wording (brief: "keep current wording, polish English").
export const missionVision = {
  mission:
    "To deliver Pakistan's finest manufactured products to international buyers with complete transparency, certified quality and reliable logistics — making every trade relationship a long-term partnership.",
  vision:
    "To become the most trusted Pakistan-origin B2B export brand globally — recognised for premium quality, ethical sourcing and seamless international trade facilitation across all product categories.",
};

// /how-we-work: shipping terms, documents, payment (current How We Work page).
export const shippingTerms = [
  { term: "EXW", text: "Ex-Works from our factory/warehouse. The buyer arranges all freight and export clearance — best for experienced importers with their own forwarders." },
  { term: "FOB", text: "Free On Board, Karachi or Lahore. We handle export formalities and loading; the buyer takes responsibility from the port of origin." },
  { term: "CIF", text: "Cost, Insurance & Freight to your destination port. We handle shipping and insurance; you handle import clearance." },
  { term: "Door-to-door", text: "Full logistics to your warehouse on request." },
];
export const exportDocuments = ["Commercial invoice", "Packing list", "Bill of lading / airway bill", "Certificate of origin", "Phytosanitary / health certificates", "SGS reports", "Custom compliance documents"];
export const paymentTerms = ["T/T (telegraphic transfer)", "Letter of Credit (L/C)", "Typically 30% advance, 70% before shipment — or as agreed in the contract"];
