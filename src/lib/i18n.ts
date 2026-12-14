/** Browser-side translation. The page is rendered in English; visible strings are swapped using public/i18n/<lang>.json. */
export const LANGS = ["en", "ar", "de", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_KEY = "gt-lang";

export type Dict = Record<string, string> & { "@prefix"?: Record<string, string> };

/** ?lang=de (shareable links) wins over the saved choice. */
export function currentLang(): Lang {
  const isLang = (v: string | null): v is Lang => (LANGS as readonly string[]).includes(v ?? "");
  const q = new URLSearchParams(window.location.search).get("lang");
  if (isLang(q)) {
    try { localStorage.setItem(LANG_KEY, q); } catch {}
    return q;
  }
  try {
    const v = localStorage.getItem(LANG_KEY);
    return isLang(v) ? v : "en";
  } catch {
    return "en";
  }
}

/** Returns null when there is no translation, so the English text stays. */
export function makeTranslator(dict: Dict, lang: Lang) {
  const prefixes = dict["@prefix"] ?? {};
  // Country lists are translated by the browser itself.
  const countries = new Map<string, string>();
  const en = new Intl.DisplayNames(["en"], { type: "region" });
  const to = new Intl.DisplayNames([lang], { type: "region" });
  for (let a = 65; a < 91; a++)
    for (let b = 65; b < 91; b++) {
      const code = String.fromCharCode(a, b);
      const name = en.of(code);
      if (name && name !== code) countries.set(name, to.of(code) ?? name);
    }

  const lookup = (t: string): string | null => {
    if (Object.hasOwn(dict, t)) return dict[t];
    // Entries with "#" stand for any number, e.g. "# styles".
    const nums = t.match(/\d+/g);
    if (nums) {
      const hit = dict[t.replace(/\d+/g, "#")];
      if (hit) {
        let i = 0;
        return hit.replace(/#/g, () => nums[i++] ?? "");
      }
    }
    const country = countries.get(t);
    if (country) return country;
    const colon = t.match(/^([^:]+): (.+)$/);
    if (colon && prefixes[colon[1]]) return `${prefixes[colon[1]]}: ${lookup(colon[2]) ?? colon[2]}`;
    if (prefixes.View && t.startsWith("View ")) return `${prefixes.View}: ${lookup(t.slice(5)) ?? t.slice(5)}`;
    const dash = t.match(/^(.+) — ([^—]+)$/);
    if (dash && Object.hasOwn(dict, dash[2])) return `${dash[1]} — ${dict[dash[2]]}`;
    return null;
  };

  return (raw: string): string | null => {
    const t = raw.replace(/\s+/g, " ").trim();
    if (!t) return null;
    const out = lookup(t);
    if (out === null) return null;
    // keep the surrounding spaces React relies on between adjacent text pieces
    return `${/^\s/.test(raw) ? " " : ""}${out}${/\s$/.test(raw) ? " " : ""}`;
  };
}
