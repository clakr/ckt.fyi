# ckt.fyi wiki

A dated record of decisions and findings for the ckt.fyi portfolio rebuild. Every claim on a page is dated or tied to a commit. Pages don't describe the current state of the code.

## Decisions

- [Rebuild from scratch](rebuild-from-scratch.md): new portfolio, not based on the old ckt.fyi design.
- [Design direction](design-direction.md): minimal, visible-grid hairlines in the style of tailwindcss.com, noise background.
- [Stack](stack.md): Astro + Tailwind, repo at `~/projects/ckt.fyi`.
- [Layout](layout.md): two columns, 1024px max width.
- [Content](content.md): sections, menu links, and where the content comes from.

## Builds

- [Prototype v1](prototype-v1.md): first layout prototype (2026-12-03, uncommitted), its open judgment calls, and the friction it hit.
- [Prototype v2 variants](prototype-v2-variants.md): A/B/C versions from structure to decoration, plus a toggle panel (2026-12-03, uncommitted).
- [Prototype v3: chosen config](prototype-v3-chosen-config.md): B as the default, rules kept out of the left column, stronger light grain (2026-12-03, uncommitted).
- [Step: Med grain, Cal Sans, menu tweak](step-grain-cal-sans.md): pruned to B, then grain set to Med, Cal Sans headings, Intro link dropped (2026-12-03).

## Preferences

- [Wiki location](wiki-location.md): the wiki lives inside the project repo.
- [Working agreements](working-agreements.md): subagent model, one commit per delegation step.
- [Step: no-comments pass](step-no-comments.md): pstack no-comments applied, two comments kept, constraint encodings pending (2026-12-03).
- [Step: oxfmt and oxlint](step-oxc-tooling.md): formatter and linter wired in, coverage gaps (2026-12-03).
