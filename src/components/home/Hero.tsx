"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gt, shop } from "@/lib/images";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

// TODO(client-video): when the hero video arrives, replace this slideshow with
// <video autoPlay muted loop playsInline poster=...> (keep the first slide as the poster).
// Slides are the sharpest real images available. The gt() rice photo (225 px) and ind.jpg (text collage)
// are too low-res / busy for a full-bleed hero — revisit when client photos arrive.
const slides = [
  { src: shop("MAR07429_1_1_-min_1_1.jpg", 1920), alt: "Handcrafted leather duffle bag", pos: "50% 45%" },
  { src: gt("salt.webp"), alt: "Pink Himalayan salt in wooden bowls", pos: "50% 50%" },
  { src: shop("Artboard5-100.jpg", 1920), alt: "Burgundy full-grain leather tote", pos: "70% 75%" },
  { src: shop("DSC04018_1_-min_1.jpg", 1920), alt: "Leather duffle bag, Tourist 50L", pos: "50% 50%" },
];

const words = ["Connecting", "Pakistan", "to", "the", "World"];

export function Hero() {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(1); // only slide 1 loads up-front, the rest after first paint settles
  const bg = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const warm = setTimeout(() => setLoaded(slides.length), 3500);
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 6500);
    return () => {
      clearTimeout(warm);
      clearInterval(t);
    };
  }, []);

  // Light parallax on scroll (transform/opacity only, one rAF per frame).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 768) return; // parallax: desktop only
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      const p = y / window.innerHeight;
      if (bg.current) bg.current.style.transform = `translate3d(0, ${p * 18}%, 0)`;
      if (content.current) {
        content.current.style.transform = `translate3d(0, ${p * 30}%, 0)`;
        content.current.style.opacity = String(Math.max(0, 1 - p / 0.7));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-deep" aria-label="Introduction">
      <div ref={bg} className="absolute inset-0 -z-10 will-change-transform">
        {slides.slice(0, loaded).map((s, i) => (
          <div
            key={s.src}
            aria-hidden={i !== active}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={i === 0 ? s.alt : ""}
              fill
              priority={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="100vw"
              quality={65}
              style={{ objectPosition: s.pos }}
              className="object-cover motion-safe:md:animate-[kenburns_18s_ease-in-out_infinite_alternate]"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/60 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/40" />
      </div>

      <div ref={content} className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center px-5 pb-40 pt-36 will-change-transform md:px-6 md:pt-44">
        <Eyebrow onDark>
          Since {site.founded} · {site.location}
        </Eyebrow>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.05] !text-cream md:text-7xl lg:text-[5.5rem]">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <span className="inline-block animate-[word-up_0.8s_var(--ease-premium)_both]" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                {w}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-cream/85 md:text-xl">
          Leather goods, premium rice and Pink Himalayan salt — exported to {site.stats.countries}+ countries.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/contact">Get a Quote</Button>
          <Button href="/products" variant="light-outline">
            Explore Products
          </Button>
          <Button href={waLink()} variant="whatsapp">
            <MessageCircle size={18} aria-hidden /> WhatsApp
          </Button>
        </div>
      </div>

      <a href="#stats" aria-label="Scroll to content" className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="flex h-11 w-7 items-start justify-center rounded-full border-2 border-cream/60 p-1.5">
          <span className="h-2 w-1 animate-[scroll-cue_1.6s_ease-in-out_infinite] rounded-full bg-gold motion-reduce:animate-none" />
        </span>
      </a>
    </section>
  );
}
