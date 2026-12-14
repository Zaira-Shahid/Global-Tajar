/** Sanity connection settings. The site runs on local data (src/data) until a project id is set. */
export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-01-01",
};
export const isSanityConfigured = /^[a-z0-9]{6,}$/.test(sanityEnv.projectId);
