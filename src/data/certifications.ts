// Brief §10 / §15: show ONLY certifications the client can prove, each linking to its certificate scan.
// Discrepancy to resolve with the client: the home page lists "EXIM Bank" while the current About page lists "IATA Freight"
// in its place. We keep the home-page list (also in the build plan) until confirmed.
// TODO(client-scan): add `scan` image paths once certificate scans are supplied (this enables the lightbox).
export type Certification = { key: string; name: string; note: string; scan?: string };

export const certifications: Certification[] = [
  { key: "iso", name: "ISO 9001:2015", note: "Quality management (certified 2019)" },
  { key: "sgs", name: "SGS Verified", note: "Third-party inspection" },
  { key: "haccp", name: "HACCP", note: "Food safety" },
  { key: "tdap", name: "TDAP Member", note: "Trade Development Authority of Pakistan" },
  { key: "exim", name: "EXIM Bank", note: "Export financing partner" },
];
