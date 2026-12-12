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
