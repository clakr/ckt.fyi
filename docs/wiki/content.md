# Content

On 2026-12-03, the user decided:

- **Menu links** (column 1) point to in-page sections (intro / experience / projects) and to socials.
- **Content source:** the user will provide the intro, experience, and projects. Agents must not invent content. Use clearly marked placeholders until the real content arrives.
- **Intro:** short and concise, in keeping with the minimal direction.

Still open as of 2026-12-03: the avatar image, the list of social links, and the content itself.

See also: [Layout](layout.md).

## Experience (2026-12-03)

- The user asked to use the Experience section of https://cv.ckt.fyi/ as the reference. A subagent (DeepSeek V4.1 Flash) copied it verbatim.
- The only edits were two PDF line-break artifacts: "cross- browser" and "up-to- date". Everything else is kept as written, including "adish", "Wordpress" and "3 (three)".
- `Job` is now company, location, dates and `roles[]` (title and highlights), because adish has two roles under one date range. The CV gives no dates per role, so none were added.
- Company and location are separated by `·` instead of the CV's `–`, matching the existing style (the subagent's choice, not yet confirmed by the user).
- **Superseded on 2026-12-03 by `ckt.fyi@66c3727`:** the user rejected the verbatim copy and the multi-role layout ("I like the minimal aesthetic earlier, I said make it your reference, you do not have to copy the structure"). The CV is the primary *reference*, and the content is written from it.
- As of `ckt.fyi@66c3727`: the original layout (company · role, dates, one-line summary) is back. The chief of staff wrote the summaries from the CV. Judgment calls not yet confirmed by the user: dates are years only; adish shows "Lead Frontend Developer" with "Joined as a fullstack developer, then led…", which assumes the fullstack role came first (the CV lists Lead first and gives no dates per role).
- Projects: the user doesn't want the CV descriptions. They want them derived from each repository. iDRS (private, personal account) and Coco Chaport (private, work account) need the user's help.

## Projects (2026-12-03)

- As of `ckt.fyi@b42d416` (the `feat(projects)` commit): Buckit (links to the GitHub repo, because `buckit.ckt.fyi` returns 404), iRealtee (`https://irealtee.com`) and Coco Chaport (no link). The descriptions were approved by the user. Sources: the user's commits, and a Buckit re-check by Sonnet.
- `Project.href` is optional, and a project without a link renders as a non-link row. Placed by a Haiku subagent.
- Still open: whether to show a tech stack for each project.

## Experience rewrite (2026-12-03)

- **Supersedes the summaries in `ckt.fyi@66c3727`.** As of `ckt.fyi@66848f3`, the summaries approved by the user are in place. M&M keeps the CV figures (91% SEO issues, 90+ Lighthouse). Marketing Master IO is written from the user's iRealtee commits. adish uses the role "Fullstack Web Developer" (the user's choice), with the summary ending "after a promotion, also led the frontend team through code reviews, mentoring and coding guidelines".
- Dates stay years only. The user didn't object, but hasn't explicitly confirmed it either.
- Placed by a Haiku subagent.
- Buckit stays linked to its repo until the user moves their sites from Vercel to Cloudflare (user, 2026-12-03).

## Name, socials, avatar (2026-12-03)

- `ckt.fyi@fceebad`: the user's name "Clark Kenneth C. Tolosa" committed, with the user's approval.
- `ckt.fyi@4dd42c9`: socials are GitHub, LinkedIn, Email (`mailto:`, which gets no new tab and no ↗) and CV (`cv.ckt.fyi`). The user approved this.
- `ckt.fyi@016f381`: the avatar is the user's GitHub avatar (`github.com/clakr.png`, 320px JPEG) at `src/assets/avatar.jpg`, rendered by `astro:assets` `<Image>`. The user asked for this.
- Still open: the tech stack icons (proposal pending), the intro (the user wants it done last), and the footer still shows a `© YYYY` placeholder.

## Footer and tech icons (2026-12-03)

- `ckt.fyi@9fe8057`: the footer shows the year at build time (`new Date().getFullYear()`). The user chose this.
- `ckt.fyi@4c2b3cf`: each project shows up to 3 Simple Icons (`simple-icons@16.39.0`, inlined SVG) in the muted grey, with the name as an SVG `<title>`. The stacks were chosen by the user: Buckit = TypeScript, React, Tailwind CSS; iRealtee = TypeScript, Astro, Vue; Coco Chaport = Nuxt, Vue, Laravel. Placed by a Haiku subagent.

## Intro (2026-12-03)

- `ckt.fyi@ca59a0d`: "Fullstack web developer in Doha, Qatar, specializing in the frontend. I build web apps and sites with Vue, React and Astro, backed by Laravel and Firebase." The user chose this from the chief of staff's drafts. "Doha" comes from the cv.ckt.fyi page title. The chief of staff made this one-line edit directly instead of through a subagent.
- Remaining placeholder: `site.description` (the meta description) still says "Personal portfolio — placeholder description."

## Sidebar link groups and new-tab projects (2026-12-03)

- `ckt.fyi@4f194e9`: project links open in a new tab (`target="_blank"`, `rel="noopener noreferrer"`), as the user asked.
- **Supersedes the single "Elsewhere" group in `ckt.fyi@4dd42c9`.** As of `ckt.fyi@8290d9a`, `linkGroups` gives Socials (GitHub, LinkedIn), Contact (Email, `clarktolosa@gmail.com`) and Documents (CV). The group names were the user's idea, refined by the chief of staff and approved by the user. Below md, the nav is a 2×2 grid.
- No phone number. The user asked whether it was safe, the chief of staff advised against it (spam, scams, SIM-swap risk), and the user agreed.
- Placed by a Haiku subagent.
- **Superseded by `ckt.fyi@3c4d02d`:** `ckt.fyi@2880e05`: linked projects show a muted ↗ after the title, matching the sidebar's external links, so users can see the link opens a new tab. The user asked for this; the chief of staff made the edit directly.

## Frontend Mentor Projects (2026-12-04)

- Added as the fourth project, after Coco Chaport. The description is based on the fm-projects header text and was approved by the user.
- It links to `fm-projects.clarktolosa.workers.dev`, not `fm.ckt.fyi`, because `ckt.fyi` expires on 2026-12-27.
- The stack is the index's own (TypeScript, Astro, Tailwind CSS), not the challenges' stacks.
- It's marked "Archived" because the user no longer works on it. Projects take an optional `archived` flag, which shows a badge under the title. The GitHub repo is not archived.

## SEO and GEO (2026-12-04)

The user asked for SEO and GEO work. No task list existed, so the chief of staff proposed six items and the user approved all of them.

- `ckt.fyi@b2e68a4`: `site.description` is now the intro, unchanged (155 characters), so the two can't drift apart. The page title is "Clark Kenneth C. Tolosa — Fullstack Web Developer", built from `site.name` and `site.jobTitle` and leaving out the domain. Both approved by the user.
- `ckt.fyi@34cbacc`: `site: "https://ckt.fyi"` in `astro.config.mjs`, plus canonical, Open Graph and per-scheme `theme-color` meta.
- `ckt.fyi@f12b495`: `@astrojs/sitemap` and a `robots.txt` endpoint that allows all crawlers (AI crawlers included) and points to the sitemap.
- `ckt.fyi@9761e34`: `ProfilePage` JSON-LD with a `Person` as its `mainEntity`: name, job title "Fullstack Web Developer", description, avatar, email, `sameAs` (GitHub, LinkedIn) and address Doha, QA. The user approved the job title and including the location. Email and links come from `linkGroups`.
- `ckt.fyi@c4f8882`: `/llms.txt` (llmstxt.org format) generated from `content.ts`.
- `ckt.fyi@35f4577`: a 1200×630 `/og.png` rendered at build time with satori and sharp in the light theme (hairline frame, avatar, name, role, domain from `site`). The user approved the draft as is. `@fontsource/geist` (static woff) is there only because satori can't read the variable woff2.

## Open items (as of 2026-12-03)

- ~~The meta description (`site.description`) still says "Personal portfolio — placeholder description." The chief of staff suggested reusing the intro; the user hasn't answered yet.~~ Superseded 2026-12-04: resolved in `ckt.fyi@b2e68a4` (the intro is the description).
- The Buckit link goes to the GitHub repo until the user moves their sites from Vercel to Cloudflare. After that, it could switch to the live URL.
- ~~Dates are years only. The user didn't object, but hasn't explicitly confirmed it.~~ Superseded 2026-12-04: the user doesn't mind years or months, so years stay.
- ~~No hosting or deploy setup yet. The template `README.md`, `AGENTS.md` and `.vscode/` haven't been trimmed.~~ Superseded 2026-12-04: hosting is on Cloudflare (see [Stack](stack.md)). `README.md` and `AGENTS.md` are rewritten for this project; `.vscode/` is kept because it was already customized (oxc extension, dev launch config).
- `ckt.fyi@3c4d02d`: at the user's request, the ↗ on projects is replaced by an icon for the link type. GitHub links (detected by hostname) get the Simple Icons GitHub mark, and other links get a globe. The svg `<title>` gives the name and says it opens in a new tab. The chief of staff made the edit directly. The sidebar still uses ↗.
- `ckt.fyi@a025485`: the Documents group (CV) was removed at the user's request because they need to update their CV first. Restore it afterwards. The user also chose to keep the sidebar's plain ↗ instead of link-type icons ("it's apparent anyways").
- Open: bring back Documents → CV once the user's CV is updated.
- 2026-12-04: the favicon was still the Astro template logo. The user chose a "CT" monogram in Cal Sans on a rounded square. `src/lib/monogram.ts` renders it with satori at build time:
  - `favicon.svg` follows the theme: a dark square in light mode, a light one in dark mode.
  - `favicon.ico` (a 32 px PNG) and `apple-touch-icon.png` (180 px, full square for iOS to round) use the dark version. ~~The chief of staff picked dark for these; the user hasn't confirmed.~~ Confirmed by the user on 2026-12-04.
- 2026-12-04: at the user's request, the OG image uses the site's dark-mode colors (page `#0c0c0c`, text gray-100, muted gray-400, white lines). The tab icon keeps following the theme, also at the user's request.
