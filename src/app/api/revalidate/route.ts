import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { json } from "@/lib/api-helpers";

export const runtime = "nodejs";

/** Sanity webhook: publishes show up on the site within seconds instead of waiting for the 5-minute refresh. */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return json({ ok: false, error: "not configured" }, 501);
  const { isValidSignature } = await parseBody(req, secret);
  if (!isValidSignature) return json({ ok: false, error: "invalid signature" }, 401);
  revalidateTag("content");
  return json({ ok: true });
}
