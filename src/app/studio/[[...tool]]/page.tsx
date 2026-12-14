import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio"; // includes robots noindex

export default function StudioPage() {
  if (!isSanityConfigured)
    return (
      <div className="mx-auto max-w-xl px-6 py-24">
        <h1 className="font-display text-3xl font-bold">Content studio is not set up yet</h1>
        <p className="mt-4 text-ink/80">The website is running on the built-in content. To edit products, team, FAQs and posts here:</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-ink/80">
          <li>Create a free project at sanity.io/manage.</li>
          <li>Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET, then redeploy.</li>
          <li>Import the current content — see docs/CMS.md.</li>
        </ol>
      </div>
    );
  return <NextStudio config={config} />;
}
