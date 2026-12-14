"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ClipboardList, Menu, X } from "lucide-react";
import clsx from "clsx";
import { mainNav, divisions, catalogueHref } from "@/data/nav";
import { useScrolled } from "@/lib/use-scrolled";
import { useInquiry } from "@/lib/inquiry-store";
import { Logo } from "./Logo";
import { MegaMenu } from "./MegaMenu";
import { TopBar } from "./TopBar";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled(40);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [openDiv, setOpenDiv] = useState<string | null>(null);
  const count = useInquiry((s) => s.items.length);
  const setInquiryOpen = useInquiry((s) => s.setOpen);
  const [hydrated, setHydrated] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    useInquiry.persist.rehydrate();
    setHydrated(true);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  // Esc closes, body scroll lock for mobile menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  // Click/focus outside closes the mega menu
  useEffect(() => {
    if (!mega) return;
    const onDown = (e: Event) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onDown);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("focusin", onDown);
    };
  }, [mega]);

  const transparent = pathname === "/" && !scrolled && !mega && !mobile;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const delayClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 150);
  };

  const linkCls = (active: boolean) =>
    clsx(
      "relative px-2.5 py-2 text-sm font-medium transition-colors hover:text-gold xl:px-3",
      active ? "text-gold" : "text-cream",
    );

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className={clsx("transition-all duration-300", scrolled ? "-mt-9" : "mt-0")}>
        <TopBar />
      </div>
      <header
        className={clsx(
          "relative transition-all duration-300",
          scrolled ? "h-16" : "h-20",
          transparent ? "bg-gradient-to-b from-navy-deep/70 to-transparent" : "bg-navy shadow-lg",
        )}
      >
        <nav
          ref={navRef}
          aria-label="Main"
          className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6"
          onMouseLeave={delayClose}
        >
          <Logo compact={scrolled} />

          <ul className="hidden items-center lg:flex">
            {mainNav.slice(0, 2).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li onMouseEnter={openMega}>
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega-products"
                // Mouse / touch: hovering has already opened it, so a click must not toggle it shut (that made it
                // impossible to open by tapping). Keyboard (Enter / Space, detail 0) toggles.
                onClick={(e) => setMega((v) => (e.detail === 0 ? !v : true))}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setMega(true);
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLAnchorElement>("#mega-products a[href]:not([tabindex='-1'])")?.focus(),
                    );
                  }
                }}
                className={clsx(linkCls(isActive("/products") || isActive("/leather") || isActive("/rice") || isActive("/salt")), "inline-flex items-center gap-1")}
              >
                Products
                <ChevronDown size={14} aria-hidden className={clsx("transition-transform", mega && "rotate-180")} />
              </button>
            </li>
            {mainNav.slice(2).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => setInquiryOpen(true)}
              aria-haspopup="dialog"
              aria-label={`Inquiry list${hydrated && count ? `, ${count} item${count > 1 ? "s" : ""}` : ""}`}
              className="relative rounded-full p-2 text-cream transition-colors hover:text-gold"
            >
              <ClipboardList size={22} aria-hidden />
              {hydrated && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-navy-deep">
                  {count}
                </span>
              )}
            </button>
            <Link
              href="/contact"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-soft sm:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              type="button"
              className="rounded-full p-2 text-cream lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
            </button>
          </div>

          {mega && (
            <div onMouseEnter={openMega}>
              <MegaMenu onNavigate={() => setMega(false)} />
            </div>
          )}
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      {mobile && (
        <div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-navy px-6 pb-28 pt-6 lg:hidden"
        >
          <ul className="divide-y divide-white/10">
            {mainNav.slice(0, 2).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-4 font-display text-xl text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                aria-expanded={productsOpen}
                onClick={() => setProductsOpen((v) => !v)}
                className="flex w-full items-center justify-between py-4 font-display text-xl text-cream"
              >
                Products
                <ChevronDown aria-hidden className={clsx("transition-transform", productsOpen && "rotate-180")} />
              </button>
              {productsOpen && (
                <div className="space-y-2 pb-3">
                  {divisions.map((d) => (
                    <div key={d.key}>
                      <button
                        type="button"
                        aria-expanded={openDiv === d.key}
                        onClick={() => setOpenDiv(openDiv === d.key ? null : d.key)}
                        className="flex w-full items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-left text-gold"
                      >
                        {d.label}
                        <ChevronDown size={16} aria-hidden className={clsx("transition-transform", openDiv === d.key && "rotate-180")} />
                      </button>
                      {openDiv === d.key && (
                        <ul className="space-y-1 px-4 py-2">
                          <li>
                            <Link href={d.href} className="block py-1.5 text-sm font-semibold text-cream">
                              All {d.label}
                            </Link>
                          </li>
                          {d.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="block py-1.5 text-sm text-cream/80">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  <Link href="/private-label#packaging" className="block rounded-lg bg-white/5 px-4 py-3 text-gold">
                    Packaging: Boxes, Jars & Bags
                  </Link>
                  <Link href={catalogueHref} className="block px-4 py-2 text-sm text-cream/70">
                    Request PDF catalogue
                  </Link>
                </div>
              )}
            </li>
            {mainNav.slice(2).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-4 font-display text-xl text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-6 flex justify-center rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-navy-deep"
          >
            Get a Quote
          </Link>
          <LanguageSwitcher className="mt-6 justify-center gap-6 text-base" />
        </div>
      )}
    </div>
  );
}
