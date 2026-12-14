"use client";
import en from "react-phone-number-input/locale/en.json";

export const fieldCls =
  "w-full rounded-lg border border-black/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/50 focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/60 aria-[invalid=true]:border-[#b3261e]";

export function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-[#b3261e]"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-ink/70">{hint}</p>}
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

const labels = en as unknown as Record<string, string>;
/** Country names (A–Z) from the phone library, keyed to the ISO code so the phone field can follow the selection. */
export const countryOptions = Object.entries(labels)
  .filter(([code]) => /^[A-Z]{2}$/.test(code) && code !== "ZZ") // ISO codes only (the file also holds UI strings)
  .map(([code, name]) => ({ code, name }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const countryCodeByName = (name: string) => countryOptions.find((c) => c.name === name)?.code;
