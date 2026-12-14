import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js/min";
import { quoteSchema } from "./quote-schema";

/** Server-side schema: same fields, with strict per-country phone validation. */
export const serverQuoteSchema = quoteSchema.extend({
  phone: z.string().refine((v) => isValidPhoneNumber(v), "Enter a valid number including the country code"),
});
