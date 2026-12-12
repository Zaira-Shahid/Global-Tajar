import { MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { waLink } from "@/lib/whatsapp";

export function CtaBand({
  title,
  text,
  quoteHref = "/contact",
  quoteLabel = "Get a Quote",
  division,
}: {
  title: string;
  text: string;
  quoteHref?: string;
  quoteLabel?: string;
  division?: string;
}) {
  return (
    <section className="bg-navy py-16 md:py-20" aria-label={title}>
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold !text-cream md:text-4xl">{title}</h2>
          <p className="mt-3 text-cream/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={quoteHref}>{quoteLabel}</Button>
          <Button href={waLink(undefined, division)} variant="whatsapp">
            <MessageCircle size={18} aria-hidden /> WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
