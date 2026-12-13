"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ClipboardCheck, FileText, Factory, PackageCheck, Send, Ship } from "lucide-react";
import { processDetails } from "@/data/timeline";

// inquiry · quotation · sample approval · production · inspection · shipping
const icons = [Send, FileText, PackageCheck, Factory, ClipboardCheck, Ship];

/** Interactive 6-step process (brief §10): pick a step or use prev / next. */
export function ProcessStepper() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = processDetails.length;
  const step = processDetails[i];
  const Icon = icons[i];
  const go = (next: number) => {
    const k = (next + n) % n;
    setI(k);
    tabs.current[k]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Export process steps" className="flex gap-2 overflow-x-auto pb-3 md:grid md:grid-cols-6 md:overflow-visible"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
        }}>
        {processDetails.map((s, k) => {
          const done = k < i;
          return (
            <button
              key={s.title}
              ref={(el) => { tabs.current[k] = el; }}
              role="tab"
              id={`step-tab-${k}`}
              aria-selected={k === i}
              aria-controls="step-panel"
              tabIndex={k === i ? 0 : -1}
              onClick={() => setI(k)}
              className="group min-w-[8.5rem] shrink-0 text-left md:min-w-0"
            >
              <span className={`block h-1.5 rounded-full transition-colors duration-500 ${k <= i ? "bg-gold" : "bg-black/15"}`} />
              <span className="mt-3 flex items-center gap-2">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${k === i ? "scale-110 bg-gold text-navy-deep" : done ? "bg-navy text-gold" : "bg-white text-navy ring-1 ring-black/15"}`}>{k + 1}</span>
              </span>
              <span className={`mt-2 block text-sm font-semibold leading-snug ${k === i ? "text-navy" : "text-ink/70"}`}>{s.title}</span>
            </button>
          );
        })}
      </div>

      <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${i}`} className="mt-6 rounded-[14px] bg-white p-6 shadow-sm md:p-10">
        <div key={i} className="grid animate-[spec-in_.4s_var(--ease-premium)_both] items-start gap-6 md:grid-cols-[auto_1fr]">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-navy text-gold">
            <Icon size={36} aria-hidden />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5f1a]">Step {i + 1} of {n}</p>
            <h3 className="mt-1 font-display text-2xl font-bold md:text-3xl">{step.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink/80">{step.text}</p>
            {/* TODO(client-photo): a photo for each step (brief §10) */}
          </div>
        </div>
        <div className="mt-8 flex justify-between">
          <button type="button" onClick={() => go(i - 1)} className="inline-flex items-center gap-1.5 rounded-full border border-navy/30 px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream">
            <ChevronLeft size={16} aria-hidden /> Previous
          </button>
          <button type="button" onClick={() => go(i + 1)} className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy-deep hover:bg-gold-soft">
            {i === n - 1 ? "Start again" : "Next step"} <ChevronRight size={16} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
