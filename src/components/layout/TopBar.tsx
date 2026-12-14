import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

const linkCls = "inline-flex items-center gap-1.5 transition-colors hover:text-gold";

export function TopBar() {
  return (
    <aside aria-label="Quick contact" className="hidden h-9 bg-navy-deep text-xs text-cream/85 md:block">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6">
        <ul className="flex items-center gap-6">
          <li>
            <a href={`mailto:${site.email}`} className={linkCls}>
              <Mail size={13} aria-hidden /> {site.email}
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className={linkCls}>
              <Phone size={13} aria-hidden /> {site.phone}
            </a>
          </li>
          <li>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <MessageCircle size={13} aria-hidden /> WhatsApp
            </a>
          </li>
          <li className="inline-flex items-center gap-1.5 text-cream/70">
            <Clock size={13} aria-hidden /> {site.hours}
          </li>
        </ul>
        <LanguageSwitcher />
      </div>
    </aside>
  );
}
