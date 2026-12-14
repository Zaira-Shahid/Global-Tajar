import type { Metadata } from "next";
import { BadgeCheck, Camera, FlaskConical, Microscope, Search, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Certifications } from "@/components/home/Certifications";
import { getCertifications } from "@/lib/content";

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description: "Multi-stage quality control, pre-shipment photo reports and third-party inspection by SGS, Bureau Veritas or Intertek. ISO 9001:2015 and HACCP.",
  alternates: { canonical: "/quality" },
};

// TODO(client-confirm): division-specific QC steps below are summarised from the brief's headings (leather inspection,
// rice lab testing, salt purity tests) and the current site's quality pages. The client should confirm the exact tests.
const divisions = [
  { key: "leather", title: "Leather inspection", icon: Search, color: "bg-leather", points: ["Materials, stitching, finish and hardware checked against the approved sample", "In-house QC on every order before shipment", "Pre-shipment photo report shared before dispatch"] },
  { key: "rice", title: "Rice lab testing", icon: FlaskConical, color: "bg-rice", points: ["Sorted and graded to the agreed specification", "Moisture, broken % and purity checked, with third-party lab reports on request", "Variety and grain length verified (Super Kernel SGS certified)"] },
  { key: "salt", title: "Salt purity tests", icon: Microscope, color: "bg-[#c27373]", points: ["Graded by size and checked for purity before packing", "Food-grade compliance documents available on request", "Third-party analysis reports available for bulk orders"] },
];
const stages = [
  { title: "Source & materials", text: "Manufacturers are selected and materials checked before production begins." },
  { title: "In-process checks", text: "Production is monitored, with regular updates and factory photos shared with you." },
  { title: "Pre-shipment inspection", text: "Every order is inspected before shipment; a quality report and photos are sent before dispatch." },
  { title: "Third-party verification", text: "Independent inspection is available on request — see below." },
];
const inspectors = ["SGS", "Bureau Veritas", "Intertek"];

export const revalidate = 300;

export default async function QualityPage() {
  const certs = await getCertifications();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Quality & Certifications" }]}
        eyebrow="Quality"
        title="Quality is a culture, not a department"
        text="Every product we export goes through a multi-stage quality control process before it leaves Pakistan."
      />

      <Section>
        <SectionHeading eyebrow="Our QC Process" title="Four Stages, Every Order" />
        <ol className="mt-12 grid gap-5 md:grid-cols-4">
          {stages.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative rounded-[14px] bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-navy-deep">{i + 1}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="By Division" title="Quality Control for Each Product Range" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {divisions.map((d, i) => (
            <Reveal as="li" key={d.key} delay={i * 0.08} className="overflow-hidden rounded-[14px] bg-cream shadow-sm">
              <div className={`flex items-center gap-3 ${d.color} p-5 text-white`}>
                <d.icon aria-hidden />
                <h3 className="font-display text-xl font-bold !text-white">{d.title}</h3>
              </div>
              <ul className="space-y-3 p-6 text-sm text-ink/80">
                {d.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <BadgeCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-gold" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Certifications items={certs} showCta={false} />
      <p className="bg-white px-5 pb-12 text-center text-sm text-ink/70">Certificate scans can be viewed and downloaded here once supplied — we only show certifications we can prove.</p>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Independent Verification" title="Third-Party Inspection" sub="Inspection by recognised bodies is available on request for bulk orders, with reports and photos shared before shipment approval." />
            <ul className="mt-6 flex flex-wrap gap-3">
              {inspectors.map((n) => (
                <li key={n} className="flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 font-semibold text-navy">
                  <ShieldCheck size={18} aria-hidden className="text-gold" /> {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[14px] bg-navy p-8 text-cream">
            <Camera aria-hidden className="text-gold" />
            <h3 className="mt-3 font-display text-xl font-bold !text-cream">Pre-shipment photo reports</h3>
            <p className="mt-2 text-sm text-cream/80">High-resolution inspection photos and a written quality report before every shipment. Lab and inspection report samples are available on request.</p>
          </div>
        </div>
      </Section>

      <CtaBand title="Need inspection or compliance documents?" text="Tell us the certificates and inspection reports your market requires and we will include them in your quotation." />
    </>
  );
}
