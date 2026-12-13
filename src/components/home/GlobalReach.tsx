"use client";
import dynamic from "next/dynamic";
import { useInView } from "@/lib/use-in-view";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { countries, regions } from "@/data/countries";

const Skeleton = () => <div className="aspect-[2/1] w-full animate-pulse rounded-[14px] bg-navy/10" aria-hidden />;
// Map (d3 + topojson) only loads once the section is near the viewport.
const WorldMap = dynamic(() => import("./WorldMap"), { ssr: false, loading: Skeleton });

export function GlobalReach({ showCta = true }: { showCta?: boolean }) {
  const [ref, near] = useInView<HTMLDivElement>("400px 0px");
  return (
    <Section id="global-reach">
      <SectionHeading eyebrow="Global Reach" title="We Export to 40+ Countries" sub="From the USA to the UAE, Germany to Japan — Global Tajar products are trusted by buyers across six continents." />
      <div ref={ref} className="mt-12">
        {near ? <WorldMap /> : <Skeleton />}
      </div>
      {/* TODO(client-countries): grow this list to the confirmed 40+ markets. */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((r, i) => (
          <Reveal key={r} delay={(i % 3) * 0.06}>
            <h3 className="font-display text-lg font-bold">{r}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {countries
                .filter((c) => c.region === r)
                .map((c) => (
                  <li key={c.id} className="rounded-full border border-navy/20 bg-white px-3 py-1 text-xs font-medium text-navy">
                    {c.name}
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/70">A selection of our key markets — ask us about your destination.</p>
      {showCta && (
        <div className="mt-6 text-center">
          <Button href="/global-reach">Explore Global Reach</Button>
        </div>
      )}
    </Section>
  );
}
