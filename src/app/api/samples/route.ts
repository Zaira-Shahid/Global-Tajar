import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { newRef, sendInquiryEmails } from "@/lib/mail";
import { saveInquiry } from "@/lib/inquiries";
import { json } from "@/lib/api-helpers";
import { requestLabel, sampleSchema } from "@/lib/quote-schema";

export const runtime = "nodejs";

/** Sample / catalogue / spec-sheet requests. */
export async function POST(req: Request) {
  const ip = clientIp(req);
  const limit = rateLimit(`samples:${ip}`);
  if (!limit.ok) return json({ ok: false, error: "Too many requests. Please try again later or message us on WhatsApp." }, 429, { "Retry-After": String(limit.retryAfter) });

  let form: FormData;
  let raw: unknown;
  try {
    form = await req.formData();
    raw = JSON.parse(String(form.get("data") ?? "{}"));
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  if (raw && typeof raw === "object" && (raw as { website?: string }).website) return json({ ok: true, ref: "GT-OK" });

  const parsed = sampleSchema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, 400);
  const v = parsed.data;

  const ts = await verifyTurnstile(String(form.get("turnstile") ?? "") || null, ip);
  if (!ts.ok) return json({ ok: false, error: "Spam check failed. Please reload the page and try again." }, 403);

  const ref = newRef();
  const label = requestLabel[v.kind];
  const saved = await saveInquiry(ref, v.kind, { name: v.name, company: v.company, email: v.email, country: v.country, products: v.products || undefined });
  const sent = await sendInquiryEmails({
    ref,
    subject: `${label} — ${v.company} (${v.country})`,
    buyerEmail: v.email,
    buyerName: v.name,
    rows: [
      ["Request", label],
      ["Name", v.name],
      ["Company", v.company],
      ["Email", v.email],
      ["Country", v.country],
      ["Products", v.products || undefined],
      ["Source IP", ip],
    ],
  });
  if (!sent.ok && !saved) return json({ ok: false, error: "We could not send your request right now. Please message us on WhatsApp or email info@globaltajar.com." }, 503);
  return json({ ok: true, ref });
}
