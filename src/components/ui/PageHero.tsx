import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Eyebrow } from "./Eyebrow";

/** Navy hero used by every inner page. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-gradient-to-br from-navy to-navy-deep py-14 md:py-20" aria-label={title}>
      <div className="mx-auto max-w-[1280px] px-5 md:px-6">
        <Breadcrumbs onDark items={crumbs} />
        <Eyebrow onDark className="mt-8">
          {eyebrow}
        </Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight !text-cream md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-cream/85">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
