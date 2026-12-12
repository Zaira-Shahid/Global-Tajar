import { Award, Headset, Package, Scale, ShieldCheck, Ship } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  { icon: Award, title: "Premium Quality", text: "Strict quality control on every shipment, with SGS-verified manufacturers." },
  { icon: Scale, title: "Competitive Pricing", text: "Factory-direct sourcing — better terms than brokers, without compromising standards." },
  { icon: Ship, title: "End-to-End Shipping", text: "FCL, LCL and air freight with HS codes, certificates of origin and customs support." },
  { icon: ShieldCheck, title: "Full Compliance", text: "HACCP, CE, FDA and country-specific documents available on request." },
  { icon: Package, title: "Custom Packaging", text: "OEM/ODM, private label and retail-ready packaging for every product." },
  { icon: Headset, title: "Dedicated Support", text: "A dedicated export manager from inquiry to delivery, reachable on WhatsApp." },
];

export function WhyChooseUs() {
  return (
    <Section id="why-us" className="bg-white">
      <SectionHeading eyebrow="Why Choose Us" title="The Global Tajar Advantage" />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={(i % 3) * 0.08}>
            <div className="group h-full rounded-[14px] border border-transparent bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-[var(--shadow-card)]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold group-hover:animate-[icon-pop_0.6s_ease-in-out] motion-reduce:animate-none">
                <it.icon size={26} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button href="/contact">Talk to Our Export Team</Button>
      </div>
    </Section>
  );
}
