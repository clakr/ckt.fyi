# ckt.fyi

Personal portfolio of Clark Kenneth C. Tolosa, live at https://ckt.fyi.

## Stack

- [Astro](https://astro.build), static output
- Tailwind CSS v4
- oxlint and oxfmt
- Cloudflare Workers static assets (`wrangler.jsonc`)

## Commands

| Command             | Action                                 |
| :------------------ | :------------------------------------- |
| `npm install`       | Install dependencies                   |
| `npm run dev`       | Start the dev server at localhost:4321 |
| `npm run build`     | Build the site to `./dist/`            |
| `npm run preview`   | Preview the build locally              |
| `npm run lint`      | Lint with oxlint                       |
| `npm run fmt`       | Format with oxfmt                      |
| `npm run fmt:check` | Check formatting                       |

## Layout

- `src/data/content.ts`: all site content
- `src/layouts/Layout.astro`: meta tags, Open Graph and JSON-LD
- `src/pages/`: the page, the 404, and the generated `og.png`, `llms.txt` and `robots.txt`
- `docs/wiki/`: dated decision log

## Deploy

Workers Builds deploys every push to `main`. The canonical origin is `site` in `astro.config.mjs`.
