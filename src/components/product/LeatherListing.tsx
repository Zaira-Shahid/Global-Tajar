"use client";
import { Suspense, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import type { LeatherCard } from "@/lib/leather-view";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "newest" | "az";
const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "az", label: "A–Z" },
];
const GROUPS = [
  { key: "gender", label: "Gender", get: (c: LeatherCard) => c.gender },
  { key: "colour", label: "Colour", get: (c: LeatherCard) => c.families },
  { key: "material", label: "Material", get: (c: LeatherCard) => [c.material] },
  { key: "use", label: "Use", get: (c: LeatherCard) => c.uses },
] as const;
type GroupKey = (typeof GROUPS)[number]["key"];

export type Sub = { slug: string; name: string };

function Grid({ items }: { items: LeatherCard[] }) {
  if (!items.length) return null;
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} linked headingLevel={2} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}

function sortItems(items: LeatherCard[], sort: Sort) {
  const a = [...items];
  if (sort === "az") return a.sort((x, y) => x.name.localeCompare(y.name));
  if (sort === "newest") return a.sort((x, y) => y.publishedAt.localeCompare(x.publishedAt));
  return a.sort((x, y) => Number(y.featured) - Number(x.featured) || x.order - y.order);
}

function Listing({ items, subs }: { items: LeatherCard[]; subs: Sub[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);

  const sort = (params.get("sort") as Sort) || "featured";
  const sub = params.get("sub") ?? "";
  const selected = useMemo(() => {
    const m = {} as Record<GroupKey, string[]>;
    for (const g of GROUPS) m[g.key] = (params.get(g.key) ?? "").split(",").filter(Boolean);
    return m;
  }, [params]);

  const options = useMemo(
    () =>
      GROUPS.map((g) => {
        const counts = new Map<string, number>();
        for (const c of items) for (const v of new Set(g.get(c))) counts.set(v, (counts.get(v) ?? 0) + 1);
        return { ...g, values: [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) };
      }).filter((g) => g.values.length > 1),
    [items],
  );

  const filtered = useMemo(() => {
    const list = items.filter(
      (c) => (!sub || c.subcategory === sub) && GROUPS.every((g) => !selected[g.key].length || g.get(c).some((v) => selected[g.key].includes(v))),
    );
    return sortItems(list, sort);
  }, [items, selected, sub, sort]);

  const push = (next: URLSearchParams) => {
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };
  const toggle = (key: GroupKey, value: string) => {
    const next = new URLSearchParams(params.toString());
    const cur = selected[key];
    const upd = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
    if (upd.length) next.set(key, upd.join(","));
    else next.delete(key);
    push(next);
  };
  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    push(next);
  };
  const activeCount = GROUPS.reduce((n, g) => n + selected[g.key].length, 0) + (sub ? 1 : 0);

  const filterPanel = (
    <div className="space-y-6">
      {options.map((g) => (
        <fieldset key={g.key}>
          <legend className="font-display text-base font-bold text-navy">{g.label}</legend>
          <ul className="mt-2 space-y-1.5">
            {g.values.map(([v, n]) => (
              <li key={v}>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink/80">
                  <input
                    type="checkbox"
                    checked={selected[g.key].includes(v)}
                    onChange={() => toggle(g.key, v)}
                    className="h-4 w-4 rounded border-black/30 accent-[#0F2A44]"
                  />
                  {v} <span className="text-ink/70">({n})</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
      {activeCount > 0 && (
        <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="text-sm font-semibold text-navy underline">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-32">{filterPanel}</div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {subs.length > 1 ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Sub-category">
              <button
                type="button"
                onClick={() => setParam("sub", "")}
                aria-pressed={!sub}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${!sub ? "border-navy bg-navy text-cream" : "border-navy/30 text-navy hover:bg-navy/5"}`}
              >
                All
              </button>
              {subs.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setParam("sub", s.slug)}
                  aria-pressed={sub === s.slug}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${sub === s.slug ? "border-navy bg-navy text-cream" : "border-navy/30 text-navy hover:bg-navy/5"}`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy lg:hidden"
            >
              <SlidersHorizontal size={16} aria-hidden /> Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <label className="flex items-center gap-2 text-sm text-ink/70">
              Sort
              <select
                value={sort}
                onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}
                className="rounded-full border border-navy/30 bg-white px-3 py-2 text-sm font-medium text-navy"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-4 text-sm text-ink/70" aria-live="polite">
          Showing {filtered.length} of {items.length} styles
        </p>
        <div className="mt-4">
          {filtered.length ? (
            <Grid items={filtered} />
          ) : (
            <div className="rounded-[14px] bg-white p-10 text-center">
              <p className="font-display text-xl font-bold text-navy">No styles match these filters</p>
              <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="mt-3 text-sm font-semibold text-navy underline">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-navy-deep/60" onClick={() => setOpen(false)} />
          <div data-lenis-prevent className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-cream p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Filters</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close filters" className="rounded-full p-2 hover:bg-black/5">
                <X size={20} aria-hidden />
              </button>
            </div>
            {filterPanel}
            <button type="button" onClick={() => setOpen(false)} className="mt-8 w-full rounded-full bg-gold py-3 text-sm font-semibold text-navy-deep">
              Show {filtered.length} styles
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Suspense fallback = the full, unfiltered grid, so products are in the server-rendered HTML. */
export function LeatherListing({ items, subs }: { items: LeatherCard[]; subs: Sub[] }) {
  const base = [...items].sort((x, y) => Number(y.featured) - Number(x.featured) || x.order - y.order);
  return (
    <Suspense fallback={<Grid items={base} />}>
      <Listing items={items} subs={subs} />
    </Suspense>
  );
}
