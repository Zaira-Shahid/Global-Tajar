import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export type LegalSection = { heading: string; paras?: string[]; items?: string[] };

export function LegalPage({ title, updated, intro, sections, crumb }: { title: string; updated: string; intro: string; sections: LegalSection[]; crumb: string }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-6 md:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <h1 className="mt-8 font-display text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-ink/70">Last updated: {updated}</p>
      <p className="mt-6 text-lg leading-relaxed text-ink/80">{intro}</p>
      {sections.map((s, i) => (
        <section key={s.heading} className="mt-10" aria-labelledby={`legal-${i}`}>
          <h2 id={`legal-${i}`} className="font-display text-2xl font-bold">
            {i + 1}. {s.heading}
          </h2>
          {s.paras?.map((p) => (
            <p key={p.slice(0, 30)} className="mt-3 leading-relaxed text-ink/80">{p}</p>
          ))}
          {s.items && (
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink/80">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
