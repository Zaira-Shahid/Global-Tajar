import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { shop } from "@/lib/images";
import { waLink } from "@/lib/whatsapp";
import { LazyQuoteForm } from "./LazyQuoteForm";

export function FinalCta() {
  return (
    <section id="quote" className="relative isolate overflow-hidden py-24 md:py-32" aria-labelledby="cta-title">
      <Image src={shop("DSC04018_1_-min_1.jpg", 1920)} alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy-deep/90" />
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 md:px-6 lg:grid-cols-2">
        <div>
          <Eyebrow onDark>Start Your Export Journey</Eyebrow>
          <h2 id="cta-title" className="mt-3 font-display text-4xl font-bold !text-cream md:text-5xl">
            Ready to source from Pakistan?
          </h2>
          <p className="mt-4 max-w-lg text-lg text-cream/80">
            Send us your inquiry. Our team replies within 24 hours with MOQ, lead time and specifications tailored to your requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={waLink()} variant="whatsapp">
              <MessageCircle size={18} aria-hidden /> WhatsApp Us Now
            </Button>
            <Button href="/contact" variant="light-outline">
              Full Quote Form
            </Button>
          </div>
        </div>

        <LazyQuoteForm />
      </div>
    </section>
  );
}
