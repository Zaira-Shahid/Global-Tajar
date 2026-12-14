"use client";
import { useState } from "react";
import { ComposableMap, Geographies, Geography, Line, Marker } from "react-simple-maps";
import world from "world-atlas/countries-110m.json";
import { countries, pakistan } from "@/data/countries";

const byId = new Map(countries.map((c) => [c.id, c.name]));

/** Curved route from Pakistan to a market, sampled as a polyline in lon/lat space. */
function arc(to: [number, number]): [number, number][] {
  const [x1, y1] = pakistan.coords;
  const [x2, y2] = to;
  const bulge = Math.min(22, Math.hypot(x2 - x1, y2 - y1) / 5);
  return Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(Math.PI * t) * bulge] as [number, number];
  });
}

export default function WorldMap() {
  const [tip, setTip] = useState<string | null>(null);
  return (
    <div dir="ltr" className="relative overflow-hidden rounded-[14px] bg-navy-deep p-2 shadow-[var(--shadow-card)]" onMouseLeave={() => setTip(null)}>
      <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 175 }} width={980} height={500} style={{ width: "100%", height: "auto" }} aria-label="World map of Global Tajar export markets" role="img">
        <Geographies geography={world as unknown as string}>
          {({ geographies }) =>
            geographies.map((g) => {
              const id = String(g.id).padStart(3, "0");
              const isPk = id === pakistan.id;
              const hit = byId.has(id);
              return (
                <Geography
                  key={g.rsmKey}
                  geography={g}
                  onMouseEnter={() => (hit || isPk) && setTip(isPk ? "Pakistan — head office" : byId.get(id) ?? null)}
                  onMouseLeave={() => setTip(null)}
                  className={isPk ? "map-geo map-pk" : hit ? "map-geo map-hit" : "map-geo"}
                />
              );
            })
          }
        </Geographies>
        {countries.map((c) => (
          <Line key={c.id} coordinates={arc(c.coords)} stroke="#E4CF94" strokeWidth={1} strokeLinecap="round" fill="none" className="route-line" style={{ opacity: 0.8 }} />
        ))}
        {countries.map((c) => (
          <Marker key={`m-${c.id}`} coordinates={c.coords}>
            <circle r={2.2} fill="#E4CF94" />
          </Marker>
        ))}
        <Marker coordinates={pakistan.coords}>
          <circle r={9} fill="#C8A24A" opacity={0.3} className="animate-ping motion-reduce:hidden" />
          <circle r={4} fill="#C8A24A" stroke="#fff" strokeWidth={1.2} />
        </Marker>
      </ComposableMap>
      <p className="pointer-events-none absolute left-4 top-4 min-h-8 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-cream" aria-live="polite">
        {tip ?? "Hover a highlighted country"}
      </p>
    </div>
  );
}
