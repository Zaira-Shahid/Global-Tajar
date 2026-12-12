# Global Tajar — Frontend Website Build Plan (Phase by Phase)

> **Repo:** https://github.com/Zaira-Shahid/Global-Tajar.git
> **Brief:** Global Tajar Website Redesign — Developer Brief v1.0 (11 Dec 2026)
> **Reference sites:** https://globaltajar.com (current site) · https://hidesleather.com/en-intl (old leather catalogue — Shopify)
> **Rule for this whole project:** at the end of **every phase** → `git add` → `git commit` → `git push`. No phase is "done" until it is pushed to GitHub and the site still builds (`npm run build` passes).

---

## 0. Site analysis summary (what we found)

### 0.1 globaltajar.com (current site — to be redesigned)
- Plain static HTML: `/index.html`, `/pages/about.html`, `/pages/products.html`, `/pages/how-we-work.html`, `/pages/leadership.html`, `/pages/why-us.html`, `/pages/blog.html`, `/pages/contact.html`.
- Home sections: Hero ("Connecting Pakistan To The World") → Stats (40+ countries, 12+ yrs, 500+ buyers, 3 divisions) → Vision (factory image + 3 points) → 3 Products → Why Choose Us (6) → Global Reach (only **20** countries) → Certifications (ISO 9001:2015, SGS, HACCP, TDAP, EXIM Bank) → FAQ (5) → CTA → Footer.
- Very few images. Real image URLs we can reuse:

| Use | URL |
|---|---|
| Logo | `https://globaltajar.com/images/logo.png` |
| Factory / industry | `https://globaltajar.com/images/ind.jpg` |
| Leather division | `https://globaltajar.com/images/leather.webp` |
| Salt division | `https://globaltajar.com/images/salt.webp` |
| Leather products | `https://globaltajar.com/images/le1.png` (belt), `le2.png` (bag), `le3.png` (laptop bag) |
| Salt products | `https://globaltajar.com/images/s1.webp` (bulk pink salt), `s2.webp` (lamps), `s3.avif` (retail jar) |
| Rice products | `https://globaltajar.com/images/r1.jpg` (Super Kernel), `r2.jpg` (IRRI-6), `r3.jpg` (1121 Sella) |
| Leadership | `https://globaltajar.com/images/ceo1.png`, `azam2.jpg`, `arfan.webp`, `arslan1.png`, `umair.png` |

- **Problems confirmed on the live site** (all must be fixed in the new build):
  - ⚠️ **`www.globaltajar.com` redirects (302) to `bsmotorsrentacar.com`** — a completely different business. DNS / hosting must be fixed before launch (see Phase 10).
  - Address placeholder `Office #XX, Business Square, Lahore`.
  - Social icons → `#`. CEO LinkedIn → `#`.
  - About page: phone `+92 XXX XXX XXXX` and `wa.me/92XXXXXXXXXX` placeholders; only image is an Unsplash stock photo.
  - Leadership: CEO bio has `[University Name]`; image captions don't match titles (Azam = "Head of Export Operations", Umair = "Quality Assurance Manager", Arslan = "Documentation & Compliance", Irfan = "Sales & Business Development").
  - Email inconsistent: `globaltajar@gmail.com` (home) vs `info@globaltajar.com` (leadership/about).
  - "40+ countries" claimed but 20 listed. Rice division has no image on home.

### 0.2 hidesleather.com/en-intl (old leather site — Shopify)
- Shopify store → full catalogue is available as JSON at `https://hidesleather.com/products.json?limit=250` and `/collections/{handle}/products.json`.
- **178 published products** (16 are "🎁 … (100% off)" free-gift clones → must be skipped) → **162 real products ≈ 75 styles** with colour variants, **1,225 images** in total.
- All images are on Shopify CDN: `https://cdn.shopify.com/s/files/1/0635/8735/2821/files/<file>` (some under `/products/<file>`). Add `?width=800` / `?width=1600` for resizing.
- Retail-only things we must **NOT** carry over: prices, BFCM sale / code HIDES50, gifts-under-$X, reviews (5,000+ stars), lifetime warranty, One Tree Planted, free US/Canada shipping, "Hides Canada" brand name inside descriptions (rewrite to Global Tajar).

### 0.3 Old leather catalogue → new B2B categories (brief §6.1)

Colour variants = one style with several colour image sets.

| New category | Sub-category | Styles (colours) |
|---|---|---|
| **Travel Bags** | Duffle bags | Traveler 45L (Saddle Brown, Black, Antique Brown) · Tourist 50L (Saddle Brown, Black, Antique Brown) · Tourist 60L · Alpha 46L (Black, Brown) · Big Mouth 40L (Saddle Brown, Antique Brown) · Woven Leather Duffle 50L · Military Leather Duffle 33L · Leather Gym Bag 37L (Mahogany, Distressed Brown) |
| | Toiletry bags | Rasage Toiletry Kit (Tan, Saddle Brown, Black, Antique Brown) · Leather Dopp Kit (Saddle Brown, Black, Antique Brown) |
| | Travel accessories | Leather Passport Holder · Passport Holder – Snap Closure |
| **Backpacks** | Leather backpacks | Leather Backpack Rucksack (Saddle Brown, Black) · Kelly (Tan, Black, Blue, Red, Saddle) · Tech Leather Backpack (Tan, Red, Blue, Black/Gold, Saddle) · Minelli · City · City 2.0 |
| **Business & Office** | Briefcases | Front Pocket (Black, Antique Brown, Saddle Brown) · Slim 17" (Serena Brown, Black, Dark Brown) · Slim 15" (Saddle Brown, Antique Brown) · Complete Leather Briefcase (Antique Brown, Black, Saddle Brown) · Thomas |
| | Messenger bags | Adam (Saddle, Antique) · Adam 2.0 (Saddle, Antique) · Coarse (Saddle, Antique, Black) · Coarse 2.0 (Saddle, Antique, Black) · Urban (Saddle, Antique, Black) |
| | Satchels | Montreal · Minimalist · Minimalist 2.0 · Minimalist Mini · Travel Leather Satchel |
| | Padfolios & tech sleeves | Zip Up Padfolio (Saddle Brown, Black) · Tech Laptop Sleeve (Saddle Brown, Black) |
| **Women's Bags** | Mini totes | Saddle Brown · Hazelnut · Dark Brown · Central Black · Bordeaux |
| | Totes & handbags | Crossbody Tote (Saddle Brown, Black, Saddle Dark) · Leather Tote Bag (Hazelnut, Coffee, Saddle Brown) · Tote – Magnetic Closure · Leather Tech Tote (Saddle Brown, Antique Brown, Black) · Leather Handbag (Saddle Brown, Black) |
| | Makeup bags | Leather Makeup Bag (Saddle Brown, Black) |
| **Small Leather Goods** | Wallets & card holders | Classic Card Wallet (Brown, Black, Blue) · 6 Cards (Serena, Dark Brown) · Mid Wing (Serena, Dark Brown) · Zip Around (Saddle, Black, Red, Orange) · Zip Around 18 Cards · Trifold (Saddle Brown) |
| | Belt bags / fanny packs | Nexus Woven Belt Bag (Saddle Brown, Woven Black, Woven Black/Red lining) · Nexus Belt Bag (Saddle Brown, Hazelnut, Antique Brown, Saffiano Black, Croco Black) |
| | Desk & home | Key Chain (Brown, Black, Blue) · Valet Tray (Brown, Black, Blue) · Coaster Set (Brown, Black, Blue) |
| **Belts & Gloves** | Belts | Heritage (Dark Brown, Brown, Black, Blue) · Distressed 1.5in · Single Stitch (Brown, Black) · Classic Dress Belt (Brown, Black) |
| | Gloves | Driving Gloves (Tan, Black) · Leather Gloves Men (Brown, Black) |
| **Leather Jackets** | Men | Removable Collar (Cognac, Black) · Ted (Cognac, Black) · Removable Hood (Cognac, Black) · Double Collar Bomber (Wood Grain, Black) · Classic Bomber · Robbie (Brown, Black) · Racer · Biker · Shearling Collar Coat |
| | Women | Daisy (Black, Blue) · Sidney Biker · Stacey · Lamb Leather Coat (Cognac) |
| **Corporate & Gift Sets** | Gift sets | Executive Traveler Set (Saddle, Black, Antique) · Executive Tourist Set (Saddle, Black, Antique) · For Her Gift Set · + every item tagged `corporate-gifts` (padfolio, card wallet, valet tray, coasters, key chain, dopp kit, makeup bag, wallets) |

**Gender tags** come from the old `men` / `women` / `men-bags` / `women-bags` collections — a product appearing in both gets both tags (exists once).

---

## 1. Tech stack (decision)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | SEO, static generation, image optimisation, API routes for forms |
| Styling | **Tailwind CSS v4** + CSS variables | Fast, consistent design tokens, RTL-ready (`dir`, logical props) |
| Animation | **Framer Motion** (UI) + **GSAP ScrollTrigger** (hero/timeline/parallax) + **Lenis** (smooth scroll) | "Heavy" premium feel brief asks for |
| Carousels | **Embla Carousel** | Light, touch-friendly |
| Map | **react-simple-maps** + TopoJSON world | Interactive global-reach map with animated lines |
| Lightbox | **yet-another-react-lightbox** | Product gallery + certificates |
| State | **Zustand** (persisted to localStorage) | Inquiry List |
| Forms | **react-hook-form + zod**, `react-phone-number-input` | Quote form validation + country picker |
| Email | **Resend** (via Next.js Route Handler) | Team notification + buyer auto-reply |
| Spam | **Cloudflare Turnstile** + honeypot + rate limit | Brief §11.2 |
| CMS (Phase 9) | **Sanity** (headless) | Team edits products/team/FAQ without a developer |
| Hosting | **Vercel** (+ Cloudflare DNS) | CDN, previews per push |
| Analytics | GA4 + Search Console (+ optional Meta Pixel) | Event tracking |

Data strategy: **Phases 1–8 use typed local data files** (`/src/data/*.ts` + generated `leather.json`) so the frontend can be built and reviewed fast. **Phase 9 moves the same shapes into Sanity** — components don't change, only the data loader.

---

## 2. Design system (used everywhere)

```css
:root {
  --navy: #0F2A44;      /* primary / header / footer */
  --navy-deep: #0A1D30;
  --gold: #C8A24A;      /* CTAs, accents, lines */
  --gold-soft: #E4CF94;
  --cream: #F4F1EA;     /* page background */
  --ink: #1B1B1B;
  --leather: #7A4A2A;   /* leather division accent */
  --rice: #5E7F3A;      /* rice division accent */
  --salt: #D98C8C;      /* salt division accent */
}
```
- Headings: **Playfair Display** (600/700). Body: **Inter** (400/500/600). Load with `next/font`.
- Radius 14px cards, 999px buttons. Shadow: `0 20px 60px -20px rgba(15,42,68,.35)`.
- Buttons: Gold solid (`Get a Quote`), Navy outline (`Explore`), Green WhatsApp (`#25D366`).
- Section rhythm: `py-24 md:py-32`, max width `1280px`, eyebrow label (gold, uppercase, letter-spacing .2em) above every H2.
- Motion rules: reveal = fade + 24px rise, 0.6s, `ease-[0.22,1,0.36,1]`; stagger 0.08s; respect `prefers-reduced-motion`.

---

## 3. Folder structure

```
global-tajar/
├─ public/
│  ├─ images/ (brand, home, leather, rice, salt, team, certificates)
│  └─ video/ (hero.mp4 + poster.jpg — when client provides)
├─ scripts/
│  ├─ fetch-leather.mjs        # pulls hidesleather catalogue → src/data/leather.json
│  └─ download-images.mjs      # optional: downloads + converts images to WebP
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx  page.tsx (Home)
│  │  ├─ about/ leadership/ products/ private-label/ how-we-work/ quality/
│  │  ├─ gallery/ global-reach/ blog/ faq/ contact/ inquiry-list/ thank-you/
│  │  ├─ leather/ [category]/ [category]/[product]/
│  │  ├─ rice/ [variety]/   salt/ [category]/
│  │  ├─ privacy/ terms/ not-found.tsx
│  │  ├─ api/quote/route.ts  api/samples/route.ts
│  │  ├─ sitemap.ts  robots.ts
│  ├─ components/
│  │  ├─ layout/ (TopBar, Header, MegaMenu, Footer, MobileCtaBar, WhatsAppFab, BackToTop, CookieBar)
│  │  ├─ home/ (Hero, StatsBar, Divisions, FeaturedLeather, RiceShowcase, SaltShowcase, AboutTeaser,
│  │  │         WhyChooseUs, HowWeWork, PrivateLabel, GlobalReach, Certifications, LeadershipPreview,
│  │  │         Testimonials, LatestPosts, FaqAccordion, FinalCta)
│  │  ├─ product/ (ProductCard, ProductGallery, B2BBox, SpecTable, QuickView, ColourDots, Filters)
│  │  ├─ inquiry/ (QuoteForm, SampleForm, InquiryListDrawer, AddToInquiryButton, WhatsAppButton)
│  │  └─ ui/ (Button, Eyebrow, SectionHeading, Counter, Reveal, Marquee, Tabs, Accordion, Modal)
│  ├─ data/ (site.ts, leather.json, leather-categories.ts, rice.ts, salt.ts, team.ts, faq.ts,
│  │         countries.ts, certifications.ts, timeline.ts, posts.ts)
│  ├─ lib/ (whatsapp.ts, inquiry-store.ts, seo.ts, images.ts, analytics.ts)
│  └─ types/
└─ next.config.ts (images.remotePatterns: cdn.shopify.com, globaltajar.com)
```

---

## 4. Git workflow (same for every phase)

```bash
# first time only
git clone https://github.com/Zaira-Shahid/Global-Tajar.git
cd Global-Tajar

# end of EVERY phase
npm run lint && npm run build          # must pass
git add .
git commit -m "phase-N: <short summary>"
git push origin main
```
Optional but recommended: work on `phase-N` branch → push → open PR → merge to `main` (Vercel gives a preview URL per PR for client review).

Commit message convention: `phase-1: design system, header, mega menu, footer`.

---

## PHASE 0 — Project setup

**Tasks**
1. `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`
2. Install: `npm i framer-motion gsap @gsap/react lenis embla-carousel-react zustand react-hook-form zod @hookform/resolvers react-phone-number-input yet-another-react-lightbox react-simple-maps lucide-react clsx resend`
3. `next.config.ts` → `images.remotePatterns` for `cdn.shopify.com` and `globaltajar.com`; `images.formats: ['image/avif','image/webp']`.
4. Fonts (Playfair Display + Inter) via `next/font/google`; tokens from §2 into `globals.css`.
5. `src/data/site.ts`: phone `+92 313 2920292`, WhatsApp `923132920292`, email `info@globaltajar.com` (+ `sales@`), hours `Mon–Sat 9:00–18:00 PKT`, address `TBC` (never the XX placeholder).
6. `.env.example`: `RESEND_API_KEY`, `QUOTE_TO_EMAILS`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`.
7. README with run instructions; `.gitignore` includes `.env*`.

**Done when:** `npm run dev` shows a blank styled page.
```bash
git add . && git commit -m "phase-0: next.js setup, tailwind tokens, fonts, deps" && git push origin main
```

---

## PHASE 1 — Global layout (on every page)

**Components**
- **TopBar**: email · phone · WhatsApp · hours · language switcher (EN active; AR/DE/FR disabled "soon"). Hidden on mobile.
- **Header**: logo left; Home · About · Products (mega) · Private Label · How We Work · Quality · Leadership · Blog · Contact; right: Inquiry List icon with count badge + gold **Get a Quote**. Transparent over home hero → solid navy + shrinks (80→64px) after 40px scroll. Mobile: hamburger → full-screen menu with accordion.
- **MegaMenu** (Products): 3 columns Leather / Rice / Salt — category links + small image each; bottom strip "View full catalogue" + "Download PDF catalogue".
- **WhatsAppFab** (bottom-right, pulse ring): popup "Chat with our export team" → Leather / Rice / Salt buttons, each opens wa.me with division-specific message.
- **MobileCtaBar** (sticky bottom, < md): `WhatsApp | Get Quote`.
- **BackToTop**, **CookieBar** (Accept / Decline non-essential; GA loads only on accept).
- **Footer**: company summary, quick links, 3-division product links, contact block, certification logos, social icons (render only if URL exists), catalogue/newsletter signup, © year.
- `lib/whatsapp.ts`:
```ts
export const waLink = (product?: string, division?: string, url?: string) =>
  `https://wa.me/923132920292?text=${encodeURIComponent(
    product
      ? `Hello Global Tajar, I am interested in: ${product} (${division}). Page: ${url}. Please share price, MOQ and lead time.`
      : `Hello Global Tajar, I would like to discuss an export order${division ? ` for ${division}` : ''}.`
  )}`;
```

**Done when:** every route shares header/footer, mega menu works with keyboard, mobile bar visible on phones.
```bash
git add . && git commit -m "phase-1: header, mega menu, footer, whatsapp fab, mobile cta bar" && git push origin main
```

---

## PHASE 2 — Landing page (STRONG) ⭐

Order is fixed by brief §5. Every section ends with a CTA. All images below are real images from the two sites.

**Image helper**
```ts
// src/lib/images.ts
export const shop = (file: string, w = 1200) =>
  `https://cdn.shopify.com/s/files/1/0635/8735/2821/${file.startsWith('products/') ? file : 'files/' + file}?width=${w}`;
export const gt = (file: string) => `https://globaltajar.com/images/${file}`;
```

| # | Section | Content | Images (from the sites) | Interaction |
|---|---|---|---|---|
| 1 | **Hero** | Eyebrow "Since 2013 · Lahore, Pakistan". H1 **"Connecting Pakistan to the World"**. Sub: "Leather goods, premium rice and Pink Himalayan salt — exported to 40+ countries." Buttons: Get a Quote · Explore Products · WhatsApp | Until client video arrives: **cross-fading Ken-Burns slideshow** of `gt('ind.jpg')`, `shop('MAR07429_1_1_-min_1_1.jpg',1920)` (Traveler duffle lifestyle), `gt('salt.webp')`, `gt('r1.jpg')`, `shop('Corporate_gifting_1.jpg',1920)`. Later swap to `<video autoPlay muted loop playsInline poster>` | Navy→transparent gradient overlay; headline words animate in (stagger), scroll-cue mouse icon, slight parallax on scroll |
| 2 | **Stats bar** | 40+ Countries · 12+ Years · 500+ Buyers · 3 Divisions | — | Count-up on view; gold dividers; overlaps hero bottom (-mt-16 glass card) |
| 3 | **Three divisions** | Leather Goods / Premium Rice / Pink Himalayan Salt + 1 line + "Explore →" | `gt('leather.webp')`, `gt('r1.jpg')`, `gt('salt.webp')` | Tall cards, image zoom + gradient on hover, 3D tilt (max 6°), division accent bar |
| 4 | **Featured leather** (12) | Traveler 45L Duffle · Tourist 50L Duffle · Leather Backpack Rucksack · Kelly Backpack · Complete Briefcase · Slim Briefcase 17" · Adam Messenger · Crossbody Tote · Saddle Brown Mini Tote · Nexus Woven Belt Bag · Zip Up Padfolio · Removable Hood Jacket | `MAR07429_1_1_-min_1_1.jpg` · `DSC04018_1_-min_1.jpg` · `leather-backpack-rucksack-734188.jpg` · `Hides-175_1_3ef535af-762f-4f9f-8612-45daeeeae869.jpg` · `complete-leather-briefcase-17-212200_abbdbc49-bdb5-42f8-9b37-4673e61cb0ec.jpg` · `MGP1114-Editcopy_3_1.jpg` · `adam-messenger-bag-01_9c5edb0c-e520-4628-acee-2a248e1ca64d.jpg` · `crossbody-leather-tote-393078.jpg` · `Saddlebrownmini_white_6.jpg` · `06e96c7b-5dc3-4cb0-9bf5-0c6ffcacf9f5_11ef75a9-f3ff-4cbf-ad10-31bb7d0b2d3d_1.jpg` · `mainimage_1_8e97f82d-1357-4d09-b2c6-3b2845ee67fa.jpg` · `removable-hood-leather-jacket-943457_1.png` (all via `shop()`) | Embla carousel with drag + arrows; 2nd image on hover; colour dots; Quick View modal; **Add to Inquiry List** + WhatsApp on each card |
| 5 | **Rice showcase** | Tabs: Super Kernel Basmati · 1121 Basmati · 1509 Basmati · IRRI-6/9 · Broken. Each tab: grain length, moisture, broken %, packing, MOQ 5 MT | `gt('r1.jpg')`, `gt('r3.jpg')`, `gt('r2.jpg')` (placeholders for others until client photos) | Split layout; image cross-fades with tab; spec rows slide in |
| 6 | **Salt showcase** | Edible pink salt · Black salt · Salt lamps · Cooking slabs · Bath salt · Animal lick | `gt('s1.webp')`, `gt('s2.webp')`, `gt('s3.avif')`, `gt('salt.webp')` + labelled placeholders | Masonry grid, hover caption slide-up, pink accent |
| 7 | **About teaser** | "From a single trade desk in Lahore to a global export brand." 3 points: Direct from Source · Quality Certified · Global Logistics. Button: About Us | `gt('ind.jpg')` | Clip-path image reveal on scroll; play-button placeholder for factory video |
| 8 | **Why choose us** | Premium Quality · Competitive Pricing · End-to-End Shipping · Full Compliance · Custom Packaging · Dedicated Support | Lucide icons | 6 cards, icon draws/bounces on view, gold border on hover |
| 9 | **How we work** | Inquiry → Quotation & Samples → Order & Production → QC & Inspection → Shipping & Docs → Delivery & After-sales | — | GSAP horizontal timeline: line fills as you scroll, step dots light up |
| 10 | **Private label / OEM** | "We manufacture under your brand" — logo embossing, custom packaging, sizes | Before/after slider: plain `shop('empty_bag.png')` vs branded `shop('giftset.jpg')`; `gt('s3.avif')` jar | Drag before/after slider |
| 11 | **Global reach** | Country list (fix to match "40+") grouped by region | — | react-simple-maps: highlighted countries, tooltips, animated dashed arcs from Pakistan |
| 12 | **Certifications** | ISO 9001:2015 · SGS · HACCP · TDAP · EXIM Bank (show only verified) | Certificate scans (client) | Logo strip; click → lightbox |
| 13 | **Leadership preview** | CEO Col Dr Talat Mehmood (Retd) + short message; 4 cards: Azam Hussain Turk (Co-Founder), Ch. Irfan Mansoor (Director), Dr. Arslan Muneer Turk (Marketing & Sales Director), Ch. Umair (Marketing & Media Manager). Button: Meet Our Leadership | `gt('ceo1.png')`, `gt('azam2.jpg')`, `gt('arfan.webp')`, `gt('arslan1.png')`, `gt('umair.png')` | Hover flip cards (front photo, back bio) |
| 14 | **Testimonials / clients** | Real B2B quotes only (client provides) — section hidden via flag until data exists. **Never reuse hidesleather retail reviews** | Client logos | Auto carousel + logo marquee |
| 15 | **Trade shows / blog** | Latest 3 posts | `shop('BELTS_GROUP-min_1.jpg')`, `shop('backpack-collection.png')`, `shop('satchel-collection.png')` as temp covers | Card grid, image zoom |
| 16 | **FAQ** | MOQ · Samples · Shipping terms · Private label · Payment (from current site) | — | Accordion, one open at a time, FAQPage schema |
| 17 | **Final CTA** | "Ready to source from Pakistan?" + short form (name, email, division, quantity, message) + WhatsApp | `shop('Artboard5-100.jpg',1920)` or `gt('ind.jpg')` bg with navy overlay | Bold full-width band |
| 18 | Footer | Phase 1 | | |

**Performance guardrails for the heavy landing:** hero first slide `priority` + `fetchPriority="high"`; everything else lazy; GSAP loaded only in client components that need it; map + carousels via `next/dynamic` with skeletons; target LCP < 2.5 s on mobile.

**Done when:** all 17 sections render on mobile/tablet/desktop, animations smooth, Lighthouse mobile ≥ 85.
```bash
git add . && git commit -m "phase-2: premium landing page - hero, stats, divisions, featured leather, rice, salt, timeline, map, leadership, faq, cta" && git push origin main
```

---

## PHASE 3 — Data migration (leather catalogue + rice + salt + site content)

### 3.1 `scripts/fetch-leather.mjs` (run on your own machine: `node scripts/fetch-leather.mjs`)
```js
// Pulls the full hidesleather Shopify catalogue and groups colour variants into styles.
import fs from 'node:fs/promises';
const BASE = 'https://hidesleather.com';
const j = (u) => fetch(BASE + u).then((r) => r.json());

const all = [];
for (let p = 1; p < 10; p++) {
  const { products } = await j(`/products.json?limit=250&page=${p}`);
  if (!products.length) break;
  all.push(...products);
}
const real = all.filter((p) => !p.title.includes('🎁') && !p.handle.includes('freegift'));

const COLLECTIONS = ['duffles','toiletry-bags','travel-accessories','backpacks','full-grain-leather-backpacks',
  'briefcases-and-messengers','leather-messenger-bags','briefcase','leather-satchels','portfolios','totes',
  'handbags','full-grain-leather-handbags','makeup-bags','fanny-packs','wallets','men-wallets','women-wallets',
  'full-grain-leather-wallets-for-women','belts-1','gloves','gloves-1','jackets','men-jackets','women-jackets',
  'corporate-gifts','gift-sets-for-travel','gift-sets-for-him','gifts-for-her','men','women','men-bags',
  'women-bags','bestsellers'];
const member = {};
for (const c of COLLECTIONS) {
  const { products = [] } = await j(`/collections/${c}/products.json?limit=250`).catch(() => ({}));
  for (const p of products) (member[p.handle] ??= []).push(c);
}

const clean = (html = '') => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ')
  .replace(/Hides( Canada| Leather)?/gi, 'Global Tajar').trim();
const slug = (s) => s.toLowerCase().replace(/["']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const styles = {};
for (const p of real) {
  const [name, colour = 'Standard'] = p.title.split(/\s+-\s+/);
  const key = slug(name);
  const s = (styles[key] ??= { slug: key, name: name.trim(), description: clean(p.body_html),
    collections: new Set(), sizes: [], colours: [] });
  (member[p.handle] || []).forEach((c) => s.collections.add(c));
  const size = p.options.find((o) => o.name === 'Size');
  if (size) s.sizes = size.values;
  s.colours.push({ name: colour.trim(), oldHandle: p.handle,
    images: p.images.map((i) => i.src.split('?')[0]) });
}
const out = Object.values(styles).map((s) => ({ ...s, collections: [...s.collections] }));
await fs.writeFile('src/data/leather.json', JSON.stringify(out, null, 2));
console.log(`${real.length} products → ${out.length} styles`);
```
- Then `src/data/leather-categories.ts` maps old collections → new categories (table in §0.3). Rule: first match wins in this priority: gift sets → jackets → belts/gloves → wallets/belt bags/desk → toiletry/travel acc. → duffles → backpacks → padfolios → satchels → briefcases/messengers → women's bags.
- Gender: `men`/`men-bags`/`men-jackets`/`men-wallets` → Men; `women*` → Women; both → Unisex.
- Use (filter): duffles/toiletry → travel; briefcase/messenger/padfolio → office; corporate-gifts/gift sets → gift; else casual.
- Add B2B defaults per style: `moq: 100 pcs (confirm)`, `leadTime: '30–45 days'`, `sample: true`, customisation list (logo emboss/deboss, colours, lining, hardware, packaging).
- **Never import** price, compare_at_price, inventory, reviews.
- Optional `scripts/download-images.mjs`: downloads every image, converts with `sharp` to WebP (1600w + 800w), saves to `public/images/leather/<style>/<colour>-n.webp`, keeps originals in a separate folder (not committed if > 100 MB — use Git LFS or keep CDN URLs).

### 3.2 Rice (`src/data/rice.ts`) — from brief §7
Super Kernel Basmati (White steam, Sella golden/creamy, Brown) · 1121 Basmati (Steam, White sella, Golden sella) · 1509 Basmati (Steam, Sella) · PK-386 (White, Sella) · IRRI-6 / IRRI-9 (Long grain white, Parboiled) · Broken (100% / 25% / 5%). Fields: avg grain length, moisture %, broken %, purity, polish, crop year, packing (1/2/5/10 kg retail, 25/50 kg PP & jute), container load MT per 20'/40', MOQ 5 MT. Known values from current site: Super Kernel 8.3 mm+ SGS certified; 1121 Sella elongates to 22 mm cooked; IRRI-6 at 5% or 25% brokens, MOQ 10 MT.

### 3.3 Salt (`src/data/salt.ts`) — from brief §8
Edible Pink (Fine 0.3–0.5 mm, Medium, Coarse 2–5 mm, Granules, Chunks, grinder bottles) · Black & White Himalayan · Lamps & Décor (natural, carved, USB, candle holders) · Cooking Blocks (plates, slabs, bowls, shot glasses) · Bath & Spa (bath salt, massage stones, tiles/bricks) · Animal Lick · Industrial (de-icing, water softening). MOQ 1 MT; lamps MOQ 500 pcs; retail jars MOQ 2,000 units (from current site).

### 3.4 Site content (`team.ts`, `faq.ts`, `timeline.ts`, `certifications.ts`, `countries.ts`)
- Team titles: use the **one confirmed title per person** (brief §9.2), drop the wrong captions; CEO education hidden until provided; LinkedIn button hidden while URL empty.
- Timeline: 2013 founded (salt → Europe) · 2015 first full container to Germany · 2017 leather division (Sialkot) · 2019 ISO 9001:2015 · 2021 Basmati rice · 2025 500+ buyers / 40+ countries / new Lahore facility.
- Countries: expand list to 40+ (client to confirm) — every country has region + ISO code for the map.

**Done when:** `leather.json` contains ~75 styles / 162 colour variants, every category in §0.3 has products.
```bash
git add . && git commit -m "phase-3: leather catalogue migration script + data, rice, salt, team, faq, timeline" && git push origin main
```

---

## PHASE 4 — Leather division pages

1. **`/leather`** — hero (`shop('Artboard5-100.jpg',1920)` / `MAR07429…`), headline "Handcrafted Full-Grain Leather, Made in Pakistan"; intro (full-grain, vegetable-tanned, Sialkot/Lahore, EU/USA/Gulf); **category tiles with product count** (temp tile images: `backpack-collection.png`, `satchel-collection.png`, `giftset.jpg`, `Corporate_gifting_1.jpg`, `jackets_woman.jpg`, `Men-Jackets-600x600.jpg`, `wallets.jpg`, `BELTS_GROUP-min_1.jpg`); leather types & colour swatches (Saddle Brown, Antique Brown, Black, Bordeaux, Hazelnut — swatch images `Saddle_brown.png`, `Antique_brown.png`, `Black.png`); customisation block; process strip (hide selection → tanning → cutting → stitching → finishing → QC); MOQ & lead-time box; CTA.
2. **`/leather/[category]`** — banner + breadcrumb; filters (Gender, Colour, Material, Use) + sort (Featured / Newest / A–Z) synced to URL query; product grid (2nd image on hover, colour dots, View · Add to Inquiry List · WhatsApp); CTA band + related categories. `generateStaticParams` for all categories.
3. **`/leather/[category]/[product]`** — shared **ProductTemplate**: gallery (hover zoom, lightbox, swipe, colour switcher swaps image set), name, short description, spec table, **B2B box instead of price** (MOQ, lead time, customisation, packaging, samples), buttons (Get a Quote prefilled · WhatsApp with name+URL · Add to Inquiry List · Download spec sheet), tabs (Description / Specifications / Customisation / Packaging & Shipping), related carousel, trust strip. Product JSON-LD **without price**.

**Done when:** every old product reachable in max 3 clicks, zero prices anywhere (`grep -ri "\$[0-9]" src` returns nothing).
```bash
git add . && git commit -m "phase-4: leather landing, category pages with filters, product detail template" && git push origin main
```

---

## PHASE 5 — Rice & Salt divisions

- **`/rice`**: hero (`gt('r1.jpg')`), intro (Punjab-grown, sortex-cleaned, export packing), variety grid, **spec comparison table** (sticky first column on mobile), packaging options, MOQ 5 MT, CTA. **`/rice/[variety]`** uses ProductTemplate with rice spec fields.
- **`/salt`**: hero (`gt('salt.webp')`), origin story (Khewra mine), category grid, **grades & mesh sizes table**, custom packaging, MOQ 1 MT, CTA. **`/salt/[category]`** uses ProductTemplate.
- Division accent colours (rice green / salt pink) applied via `data-division` attribute.
- Missing photos → elegant labelled placeholders (`/images/placeholder-rice.webp`) with a `TODO(client-photo)` comment, never random stock.

```bash
git add . && git commit -m "phase-5: rice and salt divisions with variety/category pages and spec tables" && git push origin main
```

---

## PHASE 6 — Quote, Inquiry List & WhatsApp system (most important)

1. **Inquiry List store** (`zustand` + persist): add/remove/update qty; header badge count; slide-over drawer; `/inquiry-list` page → "Submit as one quote request" (products prefilled into QuoteForm).
2. **QuoteForm** (`/contact` + modal): fields exactly as brief §11.1 (name*, company*, email*, phone with country picker*, country*, buyer type, divisions* multi, products (auto), quantity+unit*, private label Y/N, shipping term + port, message, attachment ≤ 10 MB). zod validation, honeypot, Turnstile.
3. **SampleForm** (Request Samples / Catalogue): name, company, email, country, products.
4. **`/api/quote` route**: verify Turnstile → rate-limit by IP (5/hour) → send team email (to `QUOTE_TO_EMAILS`) + buyer auto-reply ("We'll reply within 24 hours") via Resend → (Phase 9) save to Sanity `inquiry` doc with status New → redirect `/thank-you`.
5. **`/thank-you`**: success animation + **"Also send on WhatsApp"** button with all form details prefilled; fires GA event `quote_submit`.
6. WhatsApp buttons everywhere use `waLink(product, division, url)` — message format exactly per brief §11.3.

**Done when:** a test inquiry arrives in the inbox, auto-reply arrives, WhatsApp text contains product name + URL.
```bash
git add . && git commit -m "phase-6: inquiry list, quote and sample forms, api route with email + auto-reply, whatsapp prefill" && git push origin main
```

---

## PHASE 7 — Inner pages

| Page | Key content |
|---|---|
| `/about` | "Our Story" hero; Who We Are (2013 Lahore, salt → leather → rice, direct with manufacturers); stats band; Mission & Vision (polished current text); **animated vertical timeline**; core values (Quality, Integrity, Reliability 98% on-time — confirm, Sustainability); facilities; CEO strip → /leadership; certifications; CTA |
| `/leadership` | Hero "The People Behind the Brand / Our Leadership"; Meet Our CEO (portrait parallax + bio + count-up 15+/500+/40+ + LinkedIn/Message/WhatsApp); CEO letter (quote block, gold line); team grid 4→2→1 with flip + modal; "What makes our team different" (60+ yrs combined, English/Arabic/Urdu, 24-h reply); departments tabs; CTA. Person JSON-LD |
| `/how-we-work` | 6-step interactive timeline; shipping terms (FOB Karachi/Lahore, CIF, EXW, door-to-door); documents (invoice, packing list, CoO, phyto/health, B/L); payment (T/T, L/C) |
| `/quality` | QC steps per division; certificate gallery (lightbox + download); third-party inspection (SGS) |
| `/private-label` | What we customise per division; process brief → design → sample → approval → production; packaging gallery; "Start your private-label project" form with artwork upload |
| `/gallery` | Filterable masonry (Leather / Rice / Salt / Team / Trade shows / Shipping); lazy YouTube embeds (lite-youtube) |
| `/global-reach` | Full-page interactive map; countries by region; buyer case studies |
| `/blog`, `/blog/[slug]` | Categories (Leather, Rice, Salt, Export guides, News); share buttons; related-products CTA; 3 starter SEO posts |
| `/faq` | Grouped accordion (General, Leather, Rice, Salt, Shipping & Payment) + search box |
| `/contact` | Full quote form, WhatsApp, phone, email, Google Map embed, hours, "Reply within 24 hours", "Talk to our export team" per division |
| `/products` | Entry to the 3 divisions |
| `/privacy`, `/terms`, branded `not-found.tsx` | Legal + 404 with search & division links |

```bash
git add . && git commit -m "phase-7: about, leadership, how-we-work, quality, private-label, gallery, global-reach, blog, faq, contact, legal, 404" && git push origin main
```

---

## PHASE 8 — SEO, performance, analytics, accessibility

- `generateMetadata` per page (unique title/description), Open Graph images (`app/opengraph-image.tsx` per division), `sitemap.ts`, `robots.ts`, canonical URLs, `hreflang` ready (`en` now).
- JSON-LD: Organization, BreadcrumbList, Product (no `offers`), FAQPage, Person (CEO + founders).
- Images: all through `next/image`, correct `sizes`, AVIF/WebP, blur placeholders; fonts `display: swap`.
- Code-split GSAP/map/lightbox; remove unused motion on mobile; `prefers-reduced-motion`.
- GA4 (after cookie consent) + events: `whatsapp_click`, `quote_submit`, `inquiry_list_submit`, `catalogue_download`, `phone_click`, `email_click`.
- a11y: focus states, aria labels on icon buttons, colour contrast (gold on navy ≥ 4.5:1 for text), keyboard mega menu.
- Targets: **Lighthouse mobile ≥ 85**, LCP < 2.5 s, CLS < 0.1.

```bash
git add . && git commit -m "phase-8: seo metadata, json-ld, sitemap, analytics events, performance and a11y pass" && git push origin main
```

---

## PHASE 9 — CMS (Sanity) so the team can edit without a developer

- `npm create sanity@latest` → embedded Studio at `/studio` (protected, 2FA on Sanity accounts).
- Schemas: `product` (division, category, sub-category, name, slug, short/long description, images per colour with alt, specs key-value, variants, MOQ, lead time, sample, customisation & packaging checklists, spec-sheet PDF, featured/new flags, SEO), `category`, `teamMember` (all fields brief §9.3 incl. order + show-on-home), `faq`, `certificate`, `post`, `timelineItem`, `testimonial`, `homeSettings`, `siteSettings` (contacts, socials, stats), `inquiry` (status New/Contacted/Quoted/Won/Lost, assignee) + CSV export.
- Import script: `leather.json`, rice, salt, team, faq → Sanity.
- Swap data loaders in `src/lib/data.ts` to GROQ queries; ISR revalidate via Sanity webhook.

```bash
git add . && git commit -m "phase-9: sanity cms schemas, studio, data import, groq loaders, inquiry admin" && git push origin main
```

---

## PHASE 10 — Testing, launch & handover

- Test matrix: Chrome / Safari / Edge / Firefox; iPhone, Android, tablet; forms → email + CMS; every WhatsApp link; no prices/cart anywhere.
- Deploy on Vercel; connect `globaltajar.com` **and fix `www.globaltajar.com`** (currently redirects to a rent-a-car site) → `www` 301 → apex (or reverse). Check DNS records with the domain registrar.
- 301 redirects in `next.config.ts`: `/index.html → /`, `/pages/about.html → /about`, `/pages/products.html → /products`, `/pages/how-we-work.html → /how-we-work`, `/pages/leadership.html → /leadership`, `/pages/why-us.html → /about#why-us`, `/pages/blog.html → /blog`, `/pages/contact.html → /contact`; old hidesleather product handles → new product URLs (map from `oldHandle`).
- Submit sitemap in Search Console; GA4 live; backups (Sanity dataset export cron).
- Handover doc + short video: how to add a product, edit team, answer inquiries.

```bash
git add . && git commit -m "phase-10: qa fixes, redirects, launch config, handover docs" && git push origin main
git tag v1.0.0 && git push origin v1.0.0
```

---

## Acceptance checklist (brief §17)
- [ ] No prices, cart or checkout anywhere.
- [ ] Every product page: working Quote, WhatsApp (with product name + URL) and Add to Inquiry List.
- [ ] All old-site leather categories/products present with images (~75 styles / 162 colours).
- [ ] Rice and salt divisions complete with categories and photos.
- [ ] Inquiries arrive in email + admin; auto-reply works.
- [ ] Mobile Lighthouse ≥ 85; all pages responsive.
- [ ] Team can add a new product without developer help.
- [ ] `www.globaltajar.com` no longer redirects to another business.

## Content still needed from Global Tajar (blocking items)
Logo files (SVG) · real office address · social links · confirmed titles + matching portraits + LinkedIn URLs · CEO education + message · hero/factory video · rice & salt photos per variety · certificate scans · real B2B testimonials + client logos · final 40+ country list · confirmation of MOQ / lead times / "vegetable-tanned" claim · confirmation that Global Tajar has rights to use the hidesleather.com photos and product data.
