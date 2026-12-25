# Sunday Dinner Media — database-free website

Next.js App Router, React and Tailwind CSS. The original Sunday Dinner Media brand design and concept photography are maintained. Pages are pre-rendered to static assets; the only server-side code is the partnership inquiry endpoint in `worker/`. There is no Supabase connection, payment integration, account system or database. The historical database schema is kept in `supabase/schema.sql` for future work only.

## What is public
The home page, `/studios`, `/partnerships` and the privacy page are reachable. The older pages (`/experience`, `/organizations`, `/sponsorships`, `/podcast`, `/about`, `/partner`) are still built but `public/_redirects` sends them to the home page. To bring one back, remove its two lines from `_redirects` and add it to `app/sitemap.ts`.

## Membership applications
Every "Apply for Membership" button links to `APPLY_HREF` in `lib/site.ts`: the application form in Sunday Dinner OS at app.sundaydinnerworldwide.com/apply. `/join` redirects there as well. Applications are stored and reviewed in that app (separate repository); this website stores nothing.

## Local development
Use Node.js 22+ and npm.
```sh
npm ci
cp .env.example .env.local
npm run dev
```
`npm run dev` shows the pages only. To use the partnership form locally run `npm run preview`; Wrangler simulates the email and prints it instead of sending it.

## Partnership inquiries
`/partnerships` posts to `/api/partnership-inquiry` (`worker/index.ts`), which validates the fields, limits attempts to 5 a minute per address and emails the inquiry. Nothing is stored. **Do this once in Cloudflare before the first deploy**, or the deploy or the emails can fail:
1. Open sundaydinnerworldwide.com > Email > Email Routing and enable it. This adds mail (MX and TXT) DNS records. Stop if the domain already receives email through another provider.
2. Under Destination addresses add `sundaydinnerstudio@icloud.com` and click the link Cloudflare emails to it.

To change the inbox, verify the new address the same way, then update both places in `wrangler.jsonc`.

## Analytics
Google Analytics 4 is off until `NEXT_PUBLIC_GA_ID` is set in `.env.production`. With an ID, visitors see an Accept / Decline question and nothing from Google loads unless they accept. Events are listed in `lib/analytics.ts`. In GA4, mark `membership_apply_click`, `sponsorship_form_submit` and `authority_engine_click` as key events, and register `cta_location`, `division_name` and `destination_domain` as custom dimensions. The click events are clicks, not completed applications. Never use Nautiq's measurement ID here.

## Production
Production public contact settings are tracked in `.env.production` (no secrets). Avoid overriding them with `.env.local` or deployment build variables unless intended. Run:
```sh
npm run check
npm test
npm run build
npx wrangler deploy --dry-run
```
The build emits `out/`, including page HTML, SEO metadata, robots.txt, sitemap.xml and all images/scripts. A preview build can use `SITE_PUBLIC=false`. 

## Private GitHub repository
Create an empty private repository named `sunday-dinner-media` under your own account, then from this project directory:
```sh
git init
git add .
git commit -m "Initial Sunday Dinner Media MVP"
git branch -M main
git remote add origin YOUR_PRIVATE_REPOSITORY_URL
git push -u origin main
```
Never commit credentials, Node modules, build output, or personal data.

## Cloudflare Workers — free static assets
The checked-in `wrangler.jsonc` deploys static assets from `out/` plus a small Worker that runs only for `/api/*`. No database is configured. Static asset requests are free and unlimited per Cloudflare's static-assets billing documentation; `/api/*` requests count toward the Workers Free daily limit. Confirm that the selected Cloudflare account is on Workers Free before deploying and do not upgrade, purchase domains, or enable paid services.

Current setup: Workers Builds is connected to this repository and deploys every push to `main` automatically, so changes go to a branch first and are merged only when approved. If a build fails with no code error, pushing an empty commit has fixed it so far.

Original GitHub-connected setup steps (already done):
1. In your Cloudflare dashboard select Workers & Pages > Create application > GitHub, authorize access to the private repository `sunday-dinner-media` only, and select it.
2. Name the Worker `sunday-dinner-media`; root: repository root; build command: `npm run build`; deploy command: `npm run deploy` (validates contact configuration, builds, and deploys). Branch: main.
3. Review the dashboard cost information before proceeding. Do not add paid services.
4. Verify the generated workers.dev URL. In Worker Settings > Domains & Routes, add your owned custom domain `sundaydinnerworldwide.com`. Inspect potential conflicts; do not overwrite unrelated DNS records. Add www only if desired. Wait for HTTPS certificate and verify the homepage, the privacy page, that /join/ redirects to the application form, robots.txt and sitemap.xml.
5. Send a test partnership inquiry and confirm it arrives in the inbox before announcing the site.

Alternative local CLI deployment after authenticating Wrangler securely and confirming the Free plan:
```sh
npx wrangler login
npm run deploy
```
Attach the custom domain in the dashboard. Never commit API tokens or share credentials in chat.

## Future Supabase
The prior full-stack implementation and schema are preserved separately in the original source archive. To restore database-backed inquiries, reintroduce the server API and OpenNext Workers runtime, verify costs, configure secrets and RLS, and test real persistence. No migration is required for this MVP.
