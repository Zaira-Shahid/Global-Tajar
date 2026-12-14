import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { NotFoundSearch, type SearchEntry } from "@/components/pages/NotFoundSearch";
import { styleUrl } from "@/data/leather";
import { getLeather, getPosts, getRiceVarieties, getSaltCategories } from "@/lib/content";

const pages: SearchEntry[] = [
  ["About Us", "/about"], ["Leadership", "/leadership"], ["How We Work", "/how-we-work"], ["Quality & Certifications", "/quality"],
  ["Private Label / OEM", "/private-label"], ["Gallery", "/gallery"], ["Global Reach", "/global-reach"], ["Blog", "/blog"], ["FAQ", "/faq"],
  ["Contact / Get a Quote", "/contact"], ["Request Catalogue", "/contact?request=catalogue"], ["Products", "/products"],
].map(([name, href]) => ({ name, href, type: "Page" }));

async function buildIndex(): Promise<SearchEntry[]> {
  const [{ styles, categories }, rice, salt, posts] = await Promise.all([getLeather(), getRiceVarieties(), getSaltCategories(), getPosts()]);
  return [
    ...pages,
    ...categories.map((c) => ({ name: c.name, href: `/leather/${c.slug}`, type: "Leather category" })),
    ...styles.map((s) => ({ name: s.name, href: styleUrl(s), type: "Leather product" })),
    ...rice.map((r) => ({ name: r.name, href: `/rice/${r.slug}`, type: "Rice" })),
    ...salt.map((s) => ({ name: s.name, href: `/salt/${s.slug}`, type: "Salt" })),
    ...posts.map((p) => ({ name: p.title, href: `/blog/${p.slug}`, type: "Article" })),
  ];
}

export default async function NotFound() {
  const index = await buildIndex();
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28">
      <p className="font-display text-8xl font-bold text-[#8a6a14] md:text-9xl">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">This page could not be found</h1>
      <p className="mt-3 text-ink/75">The link may be old or mistyped. Search our products, or head to one of our divisions.</p>
      <NotFoundSearch index={index} />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/leather" className="rounded-full border border-leather/50 px-5 py-2.5 text-sm font-semibold text-leather hover:bg-leather hover:text-white">Leather Goods</Link>
        <Link href="/rice" className="rounded-full border border-rice/60 px-5 py-2.5 text-sm font-semibold text-[#3f5a24] hover:bg-rice hover:text-white">Premium Rice</Link>
        <Link href="/salt" className="rounded-full border border-[#c27373]/60 px-5 py-2.5 text-sm font-semibold text-[#9a4a4a] hover:bg-[#c27373] hover:text-white">Pink Himalayan Salt</Link>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back to Home</Button>
        <Button href="/contact" variant="navy-outline">Contact Us</Button>
      </div>
    </div>
  );
}
