"use client";
import { useRef, useState } from "react";

export type TabItem = { id: string; label: string; content: React.ReactNode };

export function Tabs({ tabs, label }: { tabs: TabItem[]; label: string }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent) => {
    const n = tabs.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-black/10">
        {tabs.map((t, idx) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={idx === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={idx === i ? 0 : -1}
            onClick={() => setI(idx)}
            className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              idx === i ? "border-gold text-navy" : "border-transparent text-ink/70 hover:text-navy"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, idx) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={idx !== i} className="py-6">
          {t.content}
        </div>
      ))}
    </div>
  );
}
