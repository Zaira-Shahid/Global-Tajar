import { Resend } from "resend";
import { site } from "@/data/site";

export const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export type Row = [label: string, value: string | undefined];

const FROM = () => process.env.QUOTE_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`;
const TO = () =>
  (process.env.QUOTE_TO_EMAILS || site.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** Reference shown to the buyer and in the team email, e.g. GT-20261213-K7QX */
export const newRef = () => {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const r = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  return `GT-${d}-${r}`;
};

const table = (rows: Row[]) =>
  `<table style="border-collapse:collapse;width:100%;font:14px/1.5 Arial,sans-serif">${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#667;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#111;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;
const text = (rows: Row[]) =>
  rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

type Attachment = { filename: string; content: Buffer };

/**
 * Sends the team notification and the buyer auto-reply (Resend).
 * Without RESEND_API_KEY: in development the email is logged and treated as sent; in production it fails loudly.
 */
export async function sendInquiryEmails(opts: {
  ref: string;
  subject: string;
  rows: Row[];
  buyerEmail: string;
  buyerName: string;
  attachment?: Attachment;
}) {
  const { ref, subject, rows, buyerEmail, buyerName, attachment } = opts;
  const key = process.env.RESEND_API_KEY;
  const allRows: Row[] = [["Reference", ref], ...rows];

  if (!key) {
    if (process.env.NODE_ENV === "production") return { ok: false as const, error: "email_not_configured" };
    console.log(`[mail:dev] RESEND_API_KEY not set — would send to ${TO().join(", ")}\n${subject}\n${text(allRows)}${attachment ? `\n(attachment: ${attachment.filename}, ${attachment.content.length} bytes)` : ""}`);
    return { ok: true as const, mode: "logged" as const };
  }

  const resend = new Resend(key);
  const team = await resend.emails.send({
    from: FROM(),
    to: TO(),
    replyTo: buyerEmail,
    subject,
    html: `<div style="max-width:620px">${table(allRows)}</div>`,
    text: text(allRows),
    ...(attachment ? { attachments: [{ filename: attachment.filename, content: attachment.content }] } : {}),
  });
  if (team.error) {
    console.error("[mail] team email failed", team.error);
    return { ok: false as const, error: "send_failed" };
  }

  // Auto-reply: a failure here must not lose the inquiry the team already received.
  const body = `Thank you for contacting ${site.name}.\n\nWe have received your request (reference ${ref}). Our export team will reply within 24 hours with MOQ, lead time and specifications.\n\nFor anything urgent, message us on WhatsApp: ${site.phone} (${site.hours}).`;
  const reply = await resend.emails.send({
    from: FROM(),
    to: [buyerEmail],
    replyTo: site.email,
    subject: `We received your request — ${ref}`,
    text: body,
    html: `<div style="max-width:620px;font:15px/1.6 Arial,sans-serif;color:#111"><p>Dear ${esc(buyerName)},</p><p>Thank you for contacting <b>${esc(site.name)}</b>. We have received your request (reference <b>${esc(ref)}</b>). Our export team will reply <b>within 24 hours</b> with MOQ, lead time and specifications.</p><p>For anything urgent, message us on WhatsApp: <a href="https://wa.me/${site.whatsapp}">${esc(site.phone)}</a> (${esc(site.hours)}).</p><p style="margin-top:24px;color:#667">${esc(site.name)} · ${esc(site.email)}</p></div>`,
  });
  if (reply.error) console.error("[mail] auto-reply failed", reply.error);
  return { ok: true as const, mode: "sent" as const, autoReply: !reply.error };
}
