import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
type Stats = { countries: number; years: number; buyers: number; divisions: number };

export function StatsBar({ stats }: { stats: Stats }) {
  const items = [
  { value: stats.countries, label: "Countries served", suffix: "+" },
  { value: stats.years, label: "Years of export experience", suffix: "+" },
  { value: stats.buyers, label: "International buyers", suffix: "+" },
  { value: stats.divisions, label: "Product divisions", suffix: "" },
  ];
  return (
    <section id="stats" className="relative z-10 -mt-16 px-5 md:px-6" aria-label="Global Tajar in numbers">
      <Reveal className="mx-auto grid max-w-[1100px] grid-cols-2 rounded-[14px] border border-white/60 bg-white/80 shadow-[var(--shadow-card)] backdrop-blur-xl md:grid-cols-4">
        {items.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 py-7 text-center md:py-9 ${i % 2 === 1 ? "border-l border-gold/50" : ""} ${i > 1 ? "border-t border-gold/50 md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-gold/50" : ""}`}
          >
            <p className="font-display text-4xl font-bold text-navy md:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink/65 md:text-sm">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
