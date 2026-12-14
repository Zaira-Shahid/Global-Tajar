# Content management (Sanity)

The website works **without** a CMS (content lives in `src/data`). Connect Sanity so the team can edit it without a developer.

## One-time setup (developer)

1. Create a free project at <https://www.sanity.io/manage> and a dataset called `production`.
   Set the dataset to **private** if your plan allows it. Turn on two-factor login for every team member.
2. Add these to Vercel (and `.env.local` for local work):

   | Variable | Where to get it |
   |---|---|
   | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | project settings |
   | `SANITY_API_READ_TOKEN` | API → Tokens, **Viewer** (needed for a private dataset) |
   | `SANITY_API_WRITE_TOKEN` | API → Tokens, **Editor** (saves website inquiries) |
   | `SANITY_REVALIDATE_SECRET` | any long random string |
   | `INQUIRY_EXPORT_TOKEN` | a strong password, 16+ characters (for the CSV download) |

3. API → CORS origins: add the website URL (and `http://localhost:3000`), with credentials allowed.
4. Import the current website content:

   ```bash
   npx sanity login
   npm run cms:export -- --upload-images      # Sanity downloads and hosts every photo (takes a while)
   npx sanity dataset import scripts/.cache/sanity.ndjson production --replace
   ```
   Leave out `--upload-images` to keep photos as links to the current hosts (faster, but depends on the old shop staying online).
5. API → Webhooks: URL `https://<site>/api/revalidate`, trigger on create / update / delete, secret = `SANITY_REVALIDATE_SECRET`.
   Without the webhook, changes still appear within 5 minutes.

## Everyday use (team)

Open `https://<site>/studio` and sign in.

**Add a product**
1. Choose *Leather / Rice / Salt products* → **+**.
2. Fill in the name, press **Generate** next to Slug, pick the category.
3. *Photos* tab: add a colour (use `Standard` if there is only one) and drag photos in.
4. *Wholesale* tab: MOQ and lead time. Leave blank to use the standard text.
5. **Publish**. The product appears on the site, in the menus' category pages, search and sitemap.

**Team, FAQ, blog posts, certificates, timeline, testimonials** — same pattern. Testimonials appear on the home page only once you add one; use real business buyers only.

**Home page** — choose and order the featured leather products.
**Site settings** — office address (hidden while empty), social links (buttons hidden while empty), headline numbers.

**Inquiries** — every website request is listed under *Inquiries* by status (New → Contacted → Quoted → Won / Lost). Set *Assigned to* and notes there.
Download all as a spreadsheet: `https://<site>/api/inquiries/export` (any user name; password = `INQUIRY_EXPORT_TOKEN`).
Attachments are not stored in the CMS — they arrive with the notification email.

**Backups** — `npx sanity dataset export production backup.tar.gz` (run weekly).

## Not editable in the CMS (ask a developer)
Phone, WhatsApp and email (`src/data/site.ts`), menu structure, page layouts, the How-We-Work steps, the country list and legal pages.

## Developer notes
- Schemas `src/sanity/schemas`, queries `src/sanity/queries.ts`, mappers `src/sanity/map.ts`, loaders `src/lib/content.ts`.
- If a query fails or returns nothing, that entity falls back to `src/data`, so the site never goes blank.
- `npm run cms:verify` checks, without any account, that the CMS queries return exactly the local content.
