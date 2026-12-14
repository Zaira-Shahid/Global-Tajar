"use client";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { currentLang, LANG_KEY, LANGS, type Lang } from "@/lib/i18n";

const NAMES: Record<Lang, string> = { en: "English", ar: "العربية", de: "Deutsch", fr: "Français" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => setLang(currentLang()), []);

  const choose = (l: Lang) => {
    try { localStorage.setItem(LANG_KEY, l); } catch {}
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    window.location.replace(url);
  };

  return (
    <ul className={clsx("flex items-center gap-3", className)} aria-label="Language" data-no-translate>
      {LANGS.map((l) => (
        <li key={l}>
          <button type="button" lang={l} title={NAMES[l]} aria-label={NAMES[l]} aria-current={lang === l} onClick={() => choose(l)}
            className={clsx("uppercase transition-colors", lang === l ? "font-semibold text-gold" : "text-cream/70 hover:text-gold")}>
            {l}
          </button>
        </li>
      ))}
    </ul>
  );
}
