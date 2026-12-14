import type { Metadata } from "next";
import { photoCredits } from "@/data/photo-credits";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Sources and licences of the third-party photographs used on the Global Tajar website.",
  alternates: { canonical: "/photo-credits" },
};

const licenceUrl = (l: string) => {
  const v = l.match(/^CC BY (\d\.\d)$/)?.[1];
  if (v) return `https://creativecommons.org/licenses/by/${v}/`;
  return l === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : "https://creativecommons.org/publicdomain/mark/1.0/";
};

export default function PhotoCredits() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="text-4xl">Photo credits</h1>
      <p className="mt-4 text-ink/75">
        Some photographs are illustrative and come from the sources below. They have been resized and may be cropped to fit
        the page. Their authors do not endorse Global Tajar.
      </p>
      <ul className="mt-8 space-y-4 text-sm">
        {photoCredits.map((c) => (
          <li key={c.file}>
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{c.title}</a>
            {" — "}{c.author},{" "}
            <a href={licenceUrl(c.license)} target="_blank" rel="noopener noreferrer" className="underline">{c.license}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
