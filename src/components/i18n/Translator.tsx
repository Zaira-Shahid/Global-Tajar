"use client";
import { useEffect } from "react";
import { currentLang, makeTranslator, type Dict } from "@/lib/i18n";

const ATTRS = ["placeholder", "aria-label", "title"] as const;
const SKIP = "script,style,noscript,[data-no-translate]";

export function Translator() {
  useEffect(() => {
    const lang = currentLang();
    if (lang === "en") return;
    let observer: MutationObserver | undefined;
    let stopped = false;
    const done = new WeakMap<Node, Map<string, string>>(); // node -> attribute ("" = text) -> what we wrote

    fetch(`/i18n/${lang}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<Dict>) : Promise.reject(new Error(String(r.status)))))
      .then((dict) => {
        if (stopped) return;
        const tr = makeTranslator(dict, lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        const write = (node: Node, key: string, value: string, set: (v: string) => void) => {
          if (done.get(node)?.get(key) === value) return; // our own change coming back
          const out = tr(value);
          if (out === null || out === value) return;
          if (!done.has(node)) done.set(node, new Map());
          done.get(node)!.set(key, out);
          set(out);
        };
        const text = (n: Node) => {
          if (n.parentElement && !n.parentElement.closest(SKIP)) write(n, "", n.nodeValue ?? "", (v) => (n.nodeValue = v));
        };
        const attrs = (el: Element) => {
          if (el.closest(SKIP)) return;
          for (const a of ATTRS) {
            const v = el.getAttribute(a);
            if (v) write(el, a, v, (x) => el.setAttribute(a, x));
          }
        };
        const walk = (root: Node) => {
          if (root.nodeType === Node.TEXT_NODE) return text(root);
          if (!(root instanceof Element)) return;
          attrs(root);
          root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(attrs);
          const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          for (let n = w.nextNode(); n; n = w.nextNode()) text(n);
        };

        walk(document.body);
        observer = new MutationObserver((list) => {
          for (const m of list) {
            if (m.type === "characterData") text(m.target);
            else if (m.type === "attributes") attrs(m.target as Element);
            else m.addedNodes.forEach(walk);
          }
        });
        observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
      })
      .catch(() => {}); // stays in English

    return () => {
      stopped = true;
      observer?.disconnect();
    };
  }, []);
  return null;
}
