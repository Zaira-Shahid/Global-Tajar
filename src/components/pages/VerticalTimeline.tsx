import { Reveal } from "@/components/ui/Reveal";

export function VerticalTimeline({ items }: { items: { year: string; title: string; text: string }[] }) {
  return (
    <ol className="relative mx-auto max-w-3xl border-l-2 border-gold/50 pl-8 md:pl-12">
      {items.map((m, i) => (
        <Reveal as="li" key={m.year} delay={0.05} className="relative pb-12 last:pb-0">
          <span aria-hidden className="absolute -left-[2.45rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-cream bg-gold md:-left-[3.45rem]" />
          <p className="font-display text-3xl font-bold text-[#7a5f1a]">{m.year}</p>
          <h3 className="mt-1 font-display text-xl font-bold">{m.title}</h3>
          <p className="mt-2 text-ink/75">{m.text}</p>
          {/* TODO(client-photo): a photo for each milestone (brief §10) */}
          {i === items.length - 1 && <span className="sr-only">End of timeline</span>}
        </Reveal>
      ))}
    </ol>
  );
}
