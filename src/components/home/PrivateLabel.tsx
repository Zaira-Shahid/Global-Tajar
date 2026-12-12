import { Boxes, Palette, Ruler, Stamp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { shop } from "@/lib/images";
import { BeforeAfter } from "./BeforeAfter";

const items = [
  { icon: Stamp, text: "Logo embossing & debossing" },
  { icon: Boxes, text: "Custom, retail-ready packaging" },
  { icon: Palette, text: "Your colours, lining and hardware" },
  { icon: Ruler, text: "Sizes and specifications to your brief" },
];

export function PrivateLabel() {
  return (
    <Section id="private-label" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading align="left" eyebrow="Private Label / OEM" title="We manufacture under your brand" sub="From a single style to a full collection — leather goods, rice and Himalayan salt, made and packed to your brand." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((it, i) => (
              <Reveal as="li" key={it.text} delay={i * 0.07} className="flex items-center gap-3 rounded-[14px] bg-cream p-4">
                <it.icon size={22} aria-hidden className="shrink-0 text-gold" />
                <span className="text-sm font-medium">{it.text}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/private-label">Start Your Private-Label Project</Button>
          </div>
        </div>
        <Reveal>
          <BeforeAfter src={shop("empty_bag.png", 1000)} alt="Leather duffle bag" />
          <p className="mt-3 text-center text-xs text-ink/70">Drag the slider to preview logo embossing.</p>
        </Reveal>
      </div>
    </Section>
  );
}
