import { ATTACHMENT_EXT, MAX_ATTACHMENT_MB } from "@/lib/quote-schema";

export const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  Response.json(body, { status, headers });

/** Validates the optional upload and returns it as a Buffer. */
export async function readAttachment(form: FormData): Promise<{ ok: true; file?: { filename: string; content: Buffer } } | { ok: false; error: string }> {
  const f = form.get("attachment");
  if (!(f instanceof File) || f.size === 0) return { ok: true };
  if (f.size > MAX_ATTACHMENT_MB * 1024 * 1024) return { ok: false, error: `The attachment is larger than ${MAX_ATTACHMENT_MB} MB.` };
  const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
  if (!ATTACHMENT_EXT.includes(ext)) return { ok: false, error: "This file type is not supported. Please send a PDF, image, Office file or ZIP." };
  const safe = f.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  return { ok: true, file: { filename: safe, content: Buffer.from(await f.arrayBuffer()) } };
}
