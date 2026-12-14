# Global Tajar website

B2B export website for Global Tajar — Leather Goods, Premium Rice and Pink Himalayan Salt.
**Not e-commerce:** no prices, cart or checkout. Every CTA is Get a Quote, WhatsApp or Add to Inquiry List.

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP · Lenis · Embla · Zustand · react-hook-form + zod · Resend.

## Run

```bash
npm install
cp .env.example .env.local   # fill in keys (never commit .env.local)
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Environment variables

See [.env.example](.env.example): `RESEND_API_KEY`, `QUOTE_TO_EMAILS`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`.

## Project docs

- [GLOBAL_TAJAR_BUILD_PLAN.md](GLOBAL_TAJAR_BUILD_PLAN.md) — phases, design tokens, folder structure.
- Company contact data lives in `src/data/site.ts`; image helpers in `src/lib/images.ts`.

## Images

Real images only, via `shop()` (Shopify CDN) and `gt()` (globaltajar.com). Missing photos use labelled placeholders marked `TODO(client-photo)`.

## Data (Phase 3)

| File | What it is |
|---|---|
| `src/data/leather.json` | Generated: 75 leather styles / 161 colour variants (images as Shopify file names — use `shop()`). |
| `src/data/leather.ts` | Typed loader, B2B defaults (MOQ, lead time, customisation, packaging), `getStyle`, `stylesInCategory`, `oldHandleRedirects`. |
| `src/data/leather-categories.ts` | The 8 B2B categories and sub-categories (brief §6.1). |
| `src/data/rice.ts`, `salt.ts` | Rice varieties/specs and salt categories/grades (brief §7–§8). `null` = "On request". |
| `team.ts`, `faq.ts`, `timeline.ts`, `certifications.ts`, `countries.ts` | Site content from the current site + brief. |

Regenerate the leather catalogue (needs internet; reads `hidesleather.com` product JSON, never prices/stock/reviews):

```bash
npm run data:leather                                  # fetch + build
node --experimental-strip-types scripts/verify-data.mjs   # integrity checks
```

`scripts/build-leather.mjs` holds the grouping rules, category mapping, gender/use tags, retail-text filter and the list of excluded photos.

## Quote, Inquiry List & WhatsApp (Phase 6)

- **Inquiry List** — `src/lib/inquiry-store.ts` (zustand, saved in the browser), header drawer, `/inquiry-list` page. Quantities start at each product's MOQ.
- **Forms** — `QuoteForm` (`/contact`, `/inquiry-list`) and `SampleForm` (`/contact?request=samples|catalogue|spec-sheet`). One zod schema (`src/lib/quote-schema.ts`) validates in the browser **and** in the API.
- **API** — `POST /api/quote` and `/api/samples`: honeypot → per-IP rate limit (5/hour) → Turnstile → validation → Resend team email + buyer auto-reply → `/thank-you`.
- **Without `RESEND_API_KEY`** the API logs the email to the console in development and returns a clear 503 in production (the form then offers WhatsApp). Set the keys in `.env.local` (see `.env.example`).
- **Attachments** are limited to 4 MB (Vercel request limit); the brief's 10 MB needs file storage — planned with the CMS phase.
- **WhatsApp** — `src/lib/whatsapp.ts`: product messages follow brief §11.3; the thank-you page prefills the submitted details.

## SEO, analytics & accessibility (Phase 8)

- **Metadata** — every page has a unique title (≤ 65 chars), description and canonical URL. Set `NEXT_PUBLIC_SITE_URL` in production; it drives canonicals, sitemap and share images.
- **Share images** — `opengraph-image.tsx` at the root and per division (`/leather`, `/rice`, `/salt`); product pages use their own photo.
- **`/sitemap.xml`, `/robots.txt`** — generated from the data files. Vercel preview deployments are automatically `Disallow: /`.
- **Structured data** — Organization + WebSite (sitewide), BreadcrumbList, Product (no offers/price), FAQPage, Person, Article.
- **GA4** — set `NEXT_PUBLIC_GA_ID`. Nothing loads or is queued until the visitor accepts cookies. Events: `page_view`, `whatsapp_click`, `phone_click`, `email_click`, `quote_submit`, `inquiry_list_submit`, `catalogue_download` (request).

## Content management (Phase 9)

Sanity Studio is built in at `/studio`; setup and day-to-day use are in [docs/CMS.md](docs/CMS.md).
`npm run cms:export` produces the import file, `npm run cms:verify` checks CMS ↔ local content parity.

## Launch & handover (Phase 10)

See [docs/HANDOVER.md](docs/HANDOVER.md). Redirects from the old sites are in [redirects.ts](redirects.ts); `npm run qa` checks a running site.
