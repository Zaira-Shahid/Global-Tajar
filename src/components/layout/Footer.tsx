import Link from "next/link";
import { FileText, Mail, MessageCircle, Phone, Clock, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { catalogueHref, divisions, quickLinks } from "@/data/nav";
import { getCertifications, getSettings } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

const h = "font-display text-lg font-bold text-gold";
// inline-block + py-1 keeps every footer link at least 24px tall (WCAG 2.2 target size)
const a = "inline-block py-1 text-sm text-cream/75 transition-colors hover:text-gold";

export async function Footer() {
  const [settings, certs] = await Promise.all([getSettings(), getCertifications()]);
  const socials = Object.entries(settings.social);
  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
            Global Tajar is a Lahore-based export house supplying handcrafted leather goods, premium Basmati rice and
            Pink Himalayan salt to buyers in 40+ countries — direct from source, quality certified, shipped worldwide.
          </p>
          <Link
            href={catalogueHref}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy-deep"
          >
            <FileText size={16} aria-hidden /> Request our catalogue
          </Link>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social media">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-cream/30 px-3 py-1 text-xs capitalize hover:border-gold hover:text-gold">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links">
          <h2 className={h}>Quick links</h2>
          <ul className="mt-3 space-y-0.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={a}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="grid grid-cols-2 gap-6">
          {divisions.map((d, i) => (
            <div key={d.key} className={i === 2 ? "col-span-2 sm:col-span-1" : ""}>
              <h2 className={h}>
                <Link href={d.href}>{d.label}</Link>
              </h2>
              <ul className="mt-3 space-y-0.5">
                {d.links.slice(0, 5).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={a}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div>
          <h2 className={h}>Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 py-1 hover:text-gold">
                <Phone size={16} aria-hidden /> {site.phone}
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 hover:text-gold">
                <MessageCircle size={16} aria-hidden /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 py-1 hover:text-gold">
                <Mail size={16} aria-hidden /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock size={16} aria-hidden /> {site.hours}
            </li>
            {settings.address && (
              <li className="inline-flex items-start gap-2">
                <MapPin size={16} aria-hidden className="mt-0.5" /> {settings.address}
              </li>
            )}
          </ul>
          <Link
            href="/contact"
            className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep hover:bg-gold-soft"
          >
            Get a Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-6 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Certifications">
            {certs.map((c) => (
              <li key={c.name} className="rounded-full border border-cream/25 px-3 py-1 text-cream/80">
                {c.name}
              </li>
            ))}
          </ul>
          <p className="leading-6">
            © {new Date().getFullYear()} {site.name}. All rights reserved.{" "}
            <Link href="/privacy" className="hover:text-gold">Privacy</Link> ·{" "}
            <Link href="/terms" className="hover:text-gold">Terms</Link> ·{" "}
            <Link href="/photo-credits" className="hover:text-gold">Photo credits</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
