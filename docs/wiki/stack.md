# Stack

On 2026-12-03, the user chose **Astro + Tailwind** and the repo location `~/projects/ckt.fyi`. The repo was `git init`-ed that day. Hosting has not been decided yet (as of 2026-12-03).

See also: [Rebuild from scratch](rebuild-from-scratch.md).

## Hosting (2026-12-03)

- The site is SSG (no adapter) and deploys to Cloudflare Workers as static assets: `wrangler.jsonc` serves `./dist` from the Worker `ckt-fyi` (`ckt.fyi@8462ab1`).
- The repo is public at `github.com/clakr/ckt.fyi`, and Workers Builds deploys every push to `main` (build `npm run build`, deploy `npx wrangler deploy`; preview builds on for other branches). It's live at `ckt-fyi.clarktolosa.workers.dev`; `ckt.fyi` still points at the old Vercel site until the DNS moves.
