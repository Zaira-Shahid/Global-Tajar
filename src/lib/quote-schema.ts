import { z } from "zod";

// Shared by the browser form and the API routes (brief §11.1).
export const DIVISIONS = ["Leather Goods", "Premium Rice", "Pink Himalayan Salt", "Natural Honey"] as const;
export const BUYER_TYPES = ["Importer", "Wholesaler", "Retailer", "Brand", "Other"] as const;
export const UNITS = ["pcs", "MT", "containers", "kg"] as const;
export const SHIPPING_TERMS = ["FOB", "CIF", "EXW", "Not sure yet"] as const;

/**
 * Attachment limit. Brief says 10 MB, but Vercel serverless functions accept at most ~4.5 MB per request.
 * TODO(phase-9): move uploads to Vercel Blob / Sanity assets to lift this to 10 MB.
 */
export const MAX_ATTACHMENT_MB = 4;
export const ATTACHMENT_EXT = ["pdf", "png", "jpg", "jpeg", "webp", "svg", "ai", "eps", "doc", "docx", "xls", "xlsx", "zip"];

// Light E.164 shape check for the browser (keeps the phone-number library out of the page bundle).
// The API re-validates strictly with libphonenumber — see quote-schema.server.ts.
const phone = z
  .string()
  .min(1, "Enter your WhatsApp / phone number")
  .regex(/^\+[1-9]\d{6,14}$/, "Enter a valid number including the country code");

const optionalEnum = <T extends readonly [string, ...string[]]>(vals: T) => z.union([z.enum(vals), z.literal("")]).optional();

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(150),
  email: z.email("Enter a valid email address").max(200),
  phone,
  country: z.string().trim().min(2, "Choose your country").max(80),
  buyerType: optionalEnum(BUYER_TYPES),
  divisions: z.array(z.enum(DIVISIONS)).min(1, "Choose at least one division"),
  products: z.string().trim().max(3000).optional(),
  quantity: z
    .string()
    .trim()
    .refine((v) => /^\d+(\.\d+)?$/.test(v) && Number(v) > 0, "Enter a quantity greater than 0"),
  unit: z.enum(UNITS, { message: "Choose a unit" }),
  privateLabel: optionalEnum(["Yes", "No"] as const),
  shippingTerm: optionalEnum(SHIPPING_TERMS),
  port: z.string().trim().max(100).optional(),
  message: z.string().trim().max(3000).optional(),
  /** Honeypot — real users never fill this in. */
  website: z.string().max(0).optional(),
});
export type QuoteValues = z.infer<typeof quoteSchema>;

export const REQUEST_KINDS = ["samples", "catalogue", "spec-sheet"] as const;
export const sampleSchema = z.object({
  kind: z.enum(REQUEST_KINDS),
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(150),
  email: z.email("Enter a valid email address").max(200),
  country: z.string().trim().min(2, "Choose your country").max(80),
  products: z.string().trim().max(3000).optional(),
  website: z.string().max(0).optional(),
});
export type SampleValues = z.infer<typeof sampleSchema>;

export const requestLabel: Record<(typeof REQUEST_KINDS)[number], string> = {
  samples: "Sample request",
  catalogue: "Catalogue request",
  "spec-sheet": "Spec sheet request",
};

/** What the thank-you page needs to prefill the "Also send on WhatsApp" message. */
export type InquirySummary = {
  ref: string;
  kind: "quote" | (typeof REQUEST_KINDS)[number];
  name: string;
  company: string;
  country: string;
  divisions?: string[];
  products?: string;
  quantity?: string;
  /** Number of Inquiry List items this quote was built from. */
  fromList?: number;
};
