// TODO(verify): show only certifications the client can document. Listed on the current site.
// TODO(client-scan): add `scan` image paths once certificate scans are supplied (enables the lightbox).
export type Certification = { key: string; name: string; note: string; scan?: string };

export const certifications: Certification[] = [
  { key: "iso", name: "ISO 9001:2015", note: "Quality management" },
  { key: "sgs", name: "SGS Verified", note: "Third-party inspection" },
  { key: "haccp", name: "HACCP", note: "Food safety" },
  { key: "tdap", name: "TDAP Member", note: "Trade Development Authority of Pakistan" },
  { key: "exim", name: "EXIM Bank", note: "Export financing partner" },
];
