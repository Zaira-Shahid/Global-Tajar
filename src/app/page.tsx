import { site } from "@/data/site";

// Phase 0 placeholder — replaced by the real landing page in Phase 2.
export default function Home() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-4 bg-navy px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        Phase 0 · Project setup
      </p>
      <h1 className="font-display text-4xl text-cream md:text-6xl">{site.name}</h1>
      <p className="max-w-xl text-cream/80">{site.tagline}</p>
    </main>
  );
}
