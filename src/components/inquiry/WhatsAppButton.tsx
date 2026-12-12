import { MessageCircle } from "lucide-react";
import clsx from "clsx";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppButton({
  product,
  division,
  url,
  label = "WhatsApp",
  className,
}: {
  product?: string;
  division?: string;
  url?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={waLink(product, division, url)}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 rounded-full bg-whatsapp px-3 py-2 text-xs font-semibold text-navy-deep transition hover:brightness-110",
        className,
      )}
    >
      <MessageCircle size={14} aria-hidden /> {label}
    </a>
  );
}
