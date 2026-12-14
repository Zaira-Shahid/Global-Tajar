import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { newRef, sendInquiryEmails } from "@/lib/mail";
import { saveInquiry } from "@/lib/inquiries";
import { json, readAttachment } from "@/lib/api-helpers";
import { serverQuoteSchema } from "@/lib/quote-schema.server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req);
  const limit = rateLimit(`quote:${ip}`);
  if (!limit.ok) return json({ ok: false, error: "Too many requests. Please try again later or message us on WhatsApp." }, 429, { "Retry-After": String(limit.retryAfter) });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("data") ?? "{}"));
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  // Honeypot: pretend success so bots learn nothing.
  if (raw && typeof raw === "object" && (raw as { website?: string }).website) return json({ ok: true, ref: "GT-OK" });

  const parsed = serverQuoteSchema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, 400);
  const v = parsed.data;

  const ts = await verifyTurnstile(String(form.get("turnstile") ?? "") || null, ip);
  if (!ts.ok) return json({ ok: false, error: "Spam check failed. Please reload the page and try again." }, 403);

  const att = await readAttachment(form);
  if (!att.ok) return json({ ok: false, error: att.error }, 400);

  const ref = newRef();
  // Record it in the CMS first (attachment file names only — files are emailed, not stored).
  const saved = await saveInquiry(ref, "quote", {
    name: v.name, company: v.company, email: v.email, phone: v.phone, country: v.country, buyerType: v.buyerType || undefined,
    divisions: v.divisions.join(", "), products: v.products || undefined, quantity: `${v.quantity} ${v.unit}`,
    privateLabel: v.privateLabel || undefined, shippingTerm: v.shippingTerm || undefined, port: v.port || undefined,
    message: v.message || undefined, attachmentName: att.file?.filename,
  });
  const sent = await sendInquiryEmails({
    ref,
    subject: `New quote request — ${v.company} (${v.country}) — ${v.divisions.join(", ")}`,
    buyerEmail: v.email,
    buyerName: v.name,
    attachment: att.file,
    rows: [
      ["Name", v.name],
      ["Company", v.company],
      ["Email", v.email],
      ["WhatsApp / phone", v.phone],
      ["Country", v.country],
      ["Buyer type", v.buyerType || undefined],
      ["Divisions", v.divisions.join(", ")],
      ["Products", v.products || undefined],
      ["Quantity", `${v.quantity} ${v.unit}`],
      ["Private label", v.privateLabel || undefined],
      ["Shipping term", v.shippingTerm || undefined],
      ["Destination port", v.port || undefined],
      ["Message", v.message || undefined],
      ["Attachment", att.file?.filename],
      ["Source IP", ip],
    ],
  });
  // Succeed if the team can see it either way (email sent, or stored in the CMS).
  if (!sent.ok && !saved) return json({ ok: false, error: "We could not send your request right now. Please message us on WhatsApp or email info@globaltajar.com." }, 503);

  return json({ ok: true, ref });
}
