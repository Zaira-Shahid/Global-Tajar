import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  onDark = false,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  onDark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2 className={`mt-3 font-display text-3xl font-bold md:text-5xl ${onDark ? "!text-cream" : ""}`}>{title}</h2>
      {sub && <p className={`mt-4 text-base md:text-lg ${onDark ? "text-cream/75" : "text-ink/70"}`}>{sub}</p>}
    </Reveal>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-[1280px] px-5 md:px-6">{children}</div>
    </section>
  );
}
