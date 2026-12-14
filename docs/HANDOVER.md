# Global Tajar website — handover

## 1. Go-live checklist (in order)

| # | Task | Where |
|---|---|---|
| 1 | **Make the GitHub repository private** — it is currently public and contains the client brief and build plan. | GitHub → Settings |
| 2 | Import the repo into Vercel (framework: Next.js; no special build settings). | vercel.com |
| 3 | Add the environment variables below, then redeploy. | Vercel → Settings → Environment Variables |
| 4 | Resend: create account, **verify the globaltajar.com domain**, create an API key. | resend.com + DNS |
| 5 | Cloudflare Turnstile: create a widget for the domain (site key + secret). | Cloudflare dashboard |
| 6 | Point DNS: apex and `www` to Vercel. **`www.globaltajar.com` currently redirects to a rent-a-car website** — find and remove that record / forwarding rule at the registrar or old host. | Registrar |
| 7 | Optional: point `hidesleather.com` here too, so old product links 301 to the new pages. | Registrar + Vercel domains |
| 8 | Send a test quote from the live site and confirm both the team email and the buyer auto-reply arrive. | Website |
| 9 | Google Analytics 4 property → set `NEXT_PUBLIC_GA_ID`; mark `quote_submit` as a key event. | analytics.google.com |
| 10 | Search Console: verify the domain and submit `https://globaltajar.com/sitemap.xml`. | search.google.com/search-console |
| 11 | CMS (when ready): follow [CMS.md](CMS.md). | sanity.io |
| 12 | Run the checks in §4 against the live URL. | |

### Environment variables
| Name | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` = `https://globaltajar.com` | canonical links, sitemap, share images |
| `RESEND_API_KEY`, `QUOTE_TO_EMAILS`, `QUOTE_FROM_EMAIL` | inquiry emails (without them forms show an error and offer WhatsApp) |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET` | spam protection (both together) |
| `NEXT_PUBLIC_GA_ID` | analytics (loads only after cookie consent) |
| Sanity variables, `INQUIRY_EXPORT_TOKEN` | CMS — see [CMS.md](CMS.md) |

## 2. Day-to-day

- **Add / edit products, team, FAQ, blog, certificates:** the `/studio` screen once the CMS is connected ([CMS.md](CMS.md)). Before that, a developer edits `src/data`.
- **Answer inquiries:** each request arrives by email (reply goes to the buyer). Aim for the promised 24 hours. With the CMS, set status and assignee under *Inquiries*.
- **Phone / WhatsApp / email / hours:** `src/data/site.ts`.

## 3. Maintenance
- Weekly (CMS): `npx sanity dataset export production backup-YYYY-MM-DD.tar.gz` and store it privately. It contains buyer details — never commit it to Git.
- Monthly: `npm audit`, test one inquiry, check Search Console for errors.
- Known advisories at handover: `npm audit` reports issues inside Next's bundled `postcss` (build-time only) and Sanity's tooling; fixing them needs major upgrades (Next 16 / Sanity 7). Plan that as a separate upgrade.

## 4. Checks
```bash
npm run lint && npm run build
npm start                       # in one terminal
npm run qa -- http://localhost:3000     # no prices, no placeholders, all contact links, product WhatsApp messages
npm run cms:verify              # CMS queries return the same content as src/data
node --experimental-strip-types scripts/verify-data.mjs
```
`npm run qa -- https://globaltajar.com` works against the live site too.

### Tested before handover
Edge and Firefox (desktop and 390 px width): navigation, filters, product gallery, inquiry list, forms validation, process stepper, FAQ search. axe accessibility: no violations on 120 pages. 536 redirects. Lighthouse mobile (local): mostly 85–95.

### Not yet tested
Safari (Mac/iPhone), real Android and iOS devices, real email delivery, live-server Lighthouse, the CMS against a real Sanity project.

## 5. Still needed from Global Tajar
- Logo (SVG), office address, social links.
- Photos/video: rice and salt varieties, Khewra mine, lamps/blocks/bath salt, factory and process, trade shows, shipping, hero video.
- People: portraits, LinkedIn links, full bios, CEO education, CEO letter and signature.
- Trust: certificate scans and which certificates are valid (home page said EXIM Bank, About page said IATA); real testimonials and client logos.
- Confirm: the 40+ country list (20 known), leather MOQ and lead time, rice/salt specifications, the "vegetable-tanned" wording, "98% on-time" and "60+ years".
- Legal: right to use the old leather shop's photos and text; lawyer review of Privacy and Terms.
- Blog: review and approve the three starter articles.

Code markers for these are `TODO(client-…)` / `TODO(legal-review)` comments.

## 6. Known limitations
- Attachments are limited to 4 MB (hosting limit); the brief asked for 10 MB, which needs file storage.
- The rate limit is per server instance.
- No PDF catalogue or spec sheets yet — those buttons send a request instead.
- No short training video was recorded; this document and CMS.md are the guide.

## Open items added December 2026

- **`globaltajar.com` did not resolve in DNS on 2026-12-14** (it did on 2026-12-12). Confirm the registration with the
  registrar before launch; `info@globaltajar.com` and the canonical URLs depend on it.
- Stand-ins to confirm or replace: leather MOQ and lead time, the packaging category list, and all photos listed on
  `/photo-credits`.
- Factory video and gallery video section were removed until real videos exist.

## Languages (AR / DE / FR)

Pages render in English and are translated in the visitor's browser from `public/i18n/<lang>.json` (switcher in the top bar
and mobile menu; `?lang=de` links work). The translations are machine-written and **need review by native speakers**.
Still English: product names and descriptions, blog articles, legal pages, emails and WhatsApp messages.
Changed English wording must also be updated in the three JSON files, otherwise that line shows in English.
Search engines only see English; separate `/de`, `/ar`, `/fr` URLs would be the next step if that matters.
