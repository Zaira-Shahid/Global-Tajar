import { createClient } from "next-sanity";
import { isSanityConfigured, sanityEnv } from "./env";

let client: ReturnType<typeof createClient> | null = null;
const getClient = () =>
  (client ??= createClient({ ...sanityEnv, useCdn: false, perspective: "published", token: process.env.SANITY_API_READ_TOKEN }));

/**
 * Runs a GROQ query. Returns null when Sanity is not configured or the request fails, so callers fall back to the
 * local data in src/data and the site never breaks because of the CMS.
 */
export async function sanityFetch<T>(query: string): Promise<T | null> {
  // Test hook: run queries against a local NDJSON export (see README) instead of a live dataset.
  const fixture = process.env.SANITY_FIXTURE;
  if (fixture) {
    const [{ parse, evaluate }, fs] = await Promise.all([import("groq-js"), import("node:fs")]);
    const dataset = fs.readFileSync(fixture, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
    return (await (await evaluate(parse(query), { dataset })).get()) as T;
  }
  if (!isSanityConfigured) return null;
  try {
    return await getClient().fetch<T>(query, {}, { next: { revalidate: 300, tags: ["content"] } });
  } catch (e) {
    console.error("[sanity] query failed, using local data:", e instanceof Error ? e.message : e);
    return null;
  }
}
