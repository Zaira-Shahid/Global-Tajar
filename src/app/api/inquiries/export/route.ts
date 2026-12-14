import { createHash, timingSafeEqual } from "node:crypto";
import { listInquiries } from "@/lib/inquiries";
import { toCsv } from "@/lib/csv";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COLUMNS = ["receivedAt", "ref", "status", "assignee", "kind", "name", "company", "email", "phone", "country", "buyerType", "divisions", "products", "quantity", "privateLabel", "shippingTerm", "port", "message", "attachmentName", "notes"];
const digest = (s: string) => createHash("sha256").update(s).digest();

/** CSV download for the team. The browser asks for a password: it is INQUIRY_EXPORT_TOKEN (any user name). */
export async function GET(req: Request) {
  const secret = process.env.INQUIRY_EXPORT_TOKEN;
  if (!secret || secret.length < 16) return new Response("Export is not configured.", { status: 501 });

  const auth = req.headers.get("authorization") ?? "";
  const password = auth.startsWith("Basic ") ? Buffer.from(auth.slice(6), "base64").toString("utf8").split(":").slice(1).join(":") : "";
  if (!password || !timingSafeEqual(digest(password), digest(secret))) {
    if (password && !rateLimit(`export-fail:${clientIp(req)}`, 10).ok) return new Response("Too many attempts.", { status: 429 });
    return new Response("Password required.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Global Tajar inquiries", charset="UTF-8"' } });
  }

  const rows = await listInquiries();
  if (!rows) return new Response("The CMS is not configured, so there are no stored inquiries to export.", { status: 501 });
  return new Response(toCsv(COLUMNS, rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="global-tajar-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
