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

## Cleanup: linktree (2026-12-03)

- The old `ckt.fyi` site was the `clakr/linktree` repo on Vercel. Its history was audited first (17 commits, all by the user): no secrets, emails, phone numbers or addresses, only public profile links, so no pruning was needed.
- The Vercel project `linktree` was deleted (`linktree-clakr.vercel.app` returns 404). The repo's homepage link was cleared, then the repo was archived (public, read-only).
- GoDaddy: the user turned off auto-renew for `ckt.fyi` ("Cancels 27 Dec 2026"). The two other GoDaddy subscriptions are free website-builder plans with no renewal charge.

## Cleanup: cv (2026-12-03)

- `clakr/curriculum-vitae` (Astro site plus a Strapi CMS, public) had personal contact data in its history: two information JSON files and two CV PDFs. These were removed from every commit on `main` and `old-main` with `git filter-repo` and force-pushed. It held no real secrets (only Strapi placeholder keys). The repo's homepage link was cleared and the repo was archived.
- GitHub still serves the pre-purge commits by exact hash. The user accepted that risk and declined to recreate the repo or contact GitHub Support. The local backups were deleted.
- The Vercel project `curriculum-vitae-web` was deleted. Strapi Cloud had no projects left (the CMS lapsed with the paid plan). At the user's request the Strapi account was deleted, its GitHub app uninstalled and its GitHub authorization revoked.
- The user plans to update their CV in about two weeks (around 2026-12-17). Unarchive the repo if it's reused.
