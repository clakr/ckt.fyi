# Stack

On 2026-12-03, the user chose **Astro + Tailwind** and the repo location `~/projects/ckt.fyi`. The repo was `git init`-ed that day. Hosting has not been decided yet (as of 2026-12-03).

See also: [Rebuild from scratch](rebuild-from-scratch.md).

## Hosting (2026-12-03)

- The site is SSG (no adapter) and deploys to Cloudflare Workers as static assets: `wrangler.jsonc` serves `./dist` from the Worker `ckt-fyi` (`ckt.fyi@8462ab1`).
- The repo is public at `github.com/clakr/ckt.fyi`, and Workers Builds deploys every push to `main` (build `npm run build`, deploy `npx wrangler deploy`; preview builds on for other branches). It's live at `ckt-fyi.clarktolosa.workers.dev`; `ckt.fyi` still points at the old Vercel site until the DNS moves.

## DNS on Cloudflare, ckt.fyi live (2026-12-03)

- **Supersedes "ckt.fyi still points at the old Vercel site" above.** The `ckt.fyi` zone moved from GoDaddy DNS to Cloudflare (nameservers `donald`/`melina.ns.cloudflare.com`; GoDaddy stays the registrar). It went active at 20:12 UTC. `cv` was not carried over (the user approved deleting it). `fm`, `buckit` and `evenly` still point at Vercel, unproxied, until their own cleanup.
- `ckt.fyi` and `www.ckt.fyi` are Worker custom domains in `wrangler.jsonc`. `workers_dev` and `preview_urls` are set explicitly, because Wrangler disables `workers.dev` when routes exist and the key is missing. A Redirect Rule sends `www` to the apex (301, path and query kept), and Always Use HTTPS is on.
- The domain is not being transferred or renewed: Cloudflare lists `ckt.fyi` as Premium ($15.20/yr), and the user chose to pick a new domain on 2027-01-01 instead. `ckt.fyi` expires on 2026-12-27; GoDaddy has no card selected for its renewal. Reminders exist in Todoist and as an OpenCode automation.
- 2026-12-04: on the domain switch, also change `site` in `astro.config.mjs` (`ckt.fyi@34cbacc`). The canonical, Open Graph URLs, sitemap, robots.txt, JSON-LD, llms.txt and the OG image label all come from it.

## Cleanup: linktree (2026-12-03)

- The old `ckt.fyi` site was the `clakr/linktree` repo on Vercel. Its history was audited first (17 commits, all by the user): no secrets, emails, phone numbers or addresses, only public profile links, so no pruning was needed.
- The Vercel project `linktree` was deleted (`linktree-clakr.vercel.app` returns 404). The repo's homepage link was cleared, then the repo was archived (public, read-only).
- GoDaddy: the user turned off auto-renew for `ckt.fyi` ("Cancels 27 Dec 2026"). The two other GoDaddy subscriptions are free website-builder plans with no renewal charge.

## Cleanup: cv (2026-12-03)

- `clakr/curriculum-vitae` (Astro site plus a Strapi CMS, public) had personal contact data in its history: two information JSON files and two CV PDFs. These were removed from every commit on `main` and `old-main` with `git filter-repo` and force-pushed. It held no real secrets (only Strapi placeholder keys). The repo's homepage link was cleared and the repo was archived.
- GitHub still serves the pre-purge commits by exact hash. The user accepted that risk and declined to recreate the repo or contact GitHub Support. The local backups were deleted.
- The Vercel project `curriculum-vitae-web` was deleted. Strapi Cloud had no projects left (the CMS lapsed with the paid plan). At the user's request the Strapi account was deleted, its GitHub app uninstalled and its GitHub authorization revoked.
- The user plans to update their CV in about two weeks (around 2026-12-17). Unarchive the repo if it's reused.

## Cleanup: evenly, and fm moved to Cloudflare (2026-12-04)

- **evenly:** the history audit was clean (28 commits by the user; no secrets, personal data or binaries). The Vercel project `evenly` was deleted, the `evenly` DNS record removed, the homepage link cleared and the repo archived. `evenly-five.vercel.app` still serves an older "Evenly" build that isn't under the `clakr` Vercel account, so it's probably on another account. The user should check.
- **fm:** `clakr/fm-projects@a639b15` adds `wrangler.jsonc` (Worker `fm-projects`, static `dist/`, `workers_dev` on, custom domain `fm.ckt.fyi`). The old CNAME was deleted and `wrangler deploy` run from the laptop. Workers Builds is connected to `main` (build `bun run build`), but no build has run through it yet; the first one happens on the next push. The Vercel project `fm-projects` was deleted with the Vercel CLI, and the repo homepage now points to `fm-projects.clarktolosa.workers.dev`.
- At the user's choice, the 39 Frontend Mentor challenge sites the fm index links to stay on Vercel (Hobby, free).
- `buckit.ckt.fyi` still points at Vercel (404) until the Buckit migration.

## Vercel wrap-up (2026-12-04)

- Buckit already runs on Cloudflare as the Worker `tanstack-start-app` (`clakr/buckit-v3`'s `wrangler.jsonc`, D1 database `buckit`), so the Vercel project `buckit-v3` was deleted at the user's request.
- The user keeps on Vercel: `ckt-construction-corp-v2` (`ckt.construction`), `kim`, `my-doctors-note-clone`, `neembly-exercise`, and the 39 Frontend Mentor challenges (43 projects).
- The Vercel CLI was logged out and uninstalled, and its local config removed, at the user's request. Wrangler stays.
- ~~Open: `buckit.ckt.fyi` still has a CNAME to Vercel, which now returns 404.~~ Superseded below.
- Later on 2026-12-04, the `buckit.ckt.fyi` record was deleted at the user's request. The portfolio keeps linking Buckit to its GitHub repo (the user chose not to link the live app, which opens on a login page).

## 404 page and security headers (2026-12-04)

- `ckt.fyi@9db8b27`: `src/pages/404.astro`, served by the Worker through `not_found_handling: "404-page"` in `wrangler.jsonc`.
- At the user's request, the site sends security headers from `public/_headers`: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `frame-ancestors`, `Permissions-Policy` and HSTS. The user's reasoning: little real risk on a static site, but good practice and a clean scanner score.
- The user also asked for a CSP. It's Astro's `security.csp`, a `<meta>` tag with hashes for bundled scripts and styles. Astro doesn't hash `is:inline` scripts, so the theme toggle script became a bundled script. The pre-paint theme script moved to `src/scripts/theme-init.js`, and `astro.config.mjs` hashes that file. Verified with `wrangler dev`: no CSP violations, and the theme toggle works.
- ~~Chief of staff's judgment call, not yet confirmed: HSTS `max-age` is 1 year, without `includeSubDomains` or `preload`.~~ Confirmed by the user on 2026-12-04.
- `ckt.fyi@b53ccbc` blocked the Cloudflare Web Analytics beacon, which Cloudflare injects into the page on the edge. The follow-up commit allows `static.cloudflareinsights.com` (script) and `cloudflareinsights.com` (connect) so analytics keeps working.
- Later on 2026-12-04, at the user's request, `workers_dev` is `false`, so `ckt-fyi.clarktolosa.workers.dev` no longer serves the site. `preview_urls` stays on for Workers Builds previews.
- The user chose 1-year `immutable` caching for `/_astro/*` (hashed filenames, so changes still reach visitors). The HTML and unhashed files stay `max-age=0, must-revalidate`.
