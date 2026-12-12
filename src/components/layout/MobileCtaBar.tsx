import Link from "next/link";
import { MessageCircle, FileText } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-navy-deep p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-sm font-semibold text-navy-deep"
      >
        <MessageCircle size={18} aria-hidden /> WhatsApp
      </a>
      <Link href="/contact" className="flex items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-semibold text-navy-deep">
        <FileText size={18} aria-hidden /> Get Quote
      </Link>
    </div>
  );
}
