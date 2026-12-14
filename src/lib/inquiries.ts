// Inquiry records in the CMS (brief §11.2). Server only.
import { createClient } from "next-sanity";
import { isSanityConfigured, sanityEnv } from "@/sanity/env";

const client = () => {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  return isSanityConfigured && token ? createClient({ ...sanityEnv, token, useCdn: false, perspective: "published" }) : null;
};
export const inquiriesEnabled = () => !!client();

/**
 * Saves an inquiry with status "New". The id contains a dot ("inquiry.<ref>"), which Sanity never serves to anonymous
 * requests — even on a public dataset — so buyer details stay private. Returns false if not configured or on error.
 */
export async function saveInquiry(ref: string, kind: string, fields: Record<string, string | undefined>) {
  const c = client();
  if (!c) return false;
  try {
    await c.create({ _id: `inquiry.${ref}`, _type: "inquiry", status: "New", ref, kind, receivedAt: new Date().toISOString(), ...fields });
    return true;
  } catch (e) {
    console.error("[inquiries] could not save", e instanceof Error ? e.message : e);
    return false;
  }
}

export async function listInquiries() {
  const c = client();
  if (!c) return null;
  return c.fetch<Record<string, string | undefined>[]>(`*[_type == "inquiry"] | order(receivedAt desc)`, {}, { cache: "no-store" });
}
