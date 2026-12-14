import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { newRef, sendInquiryEmails } from "@/lib/mail";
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
  if (!sent.ok) return json({ ok: false, error: "We could not send your request right now. Please message us on WhatsApp or email info@globaltajar.com." }, 503);

  // TODO(phase-9): also save the inquiry to Sanity (status: New).
  return json({ ok: true, ref });
}
