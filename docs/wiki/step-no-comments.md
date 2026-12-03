# Step: no-comments pass

On 2026-12-03 the user asked to apply pstack's `no-comments` skill. pstack isn't installed locally; the skill and its `comment-sicko` reviewer were taken from `github.com/michael-denyer/pstack-claude` (`plugins/pstack/skills/no-comments`, `plugins/pstack/agents/comment-sicko.md`). The reviewer ran on DeepSeek V4.1 Flash per [working agreements](working-agreements.md), not the skill's default Opus.

## As of `ckt.fyi@314faa6`

- Scope: `src/**` and `astro.config.mjs`. 34 comment blocks deleted; the diff was checked to be comment-only and the build passes.
- Kept: the sticky-containment note in `Shell.astro` (CSS rule, MDN `position` sticky) and `// @ts-check` in `astro.config.mjs` (tooling pragma).
- Rationale that used to live in comments (muted-grey contrast, grain values, Cal Sans weight) is already recorded in [Step: Med grain, Cal Sans](step-grain-cal-sans.md) and [Prototype v3](prototype-v3-chosen-config.md).

## MUST KILL flags

- `rule-t` / `rule-b` silently needed a `relative` caller. Accepted: both utilities now set `position: relative`, and the top band dropped its own `relative`. Sections and the footer keep `relative` because their `Tick`s need it on desktop too.
- `html { overflow-x: clip }` "should be owned by the full-bleed utility". Rejected by me: the rules are pseudo-elements reaching `-100vw`, so the overflow can only be clipped on an ancestor; no in-scope reshape removes it.

## Open: constraints whose comments were deleted (awaiting the user, 2026-12-03)

1. `src/data/content.ts` is placeholder and agents must not invent real content.
2. Nav `href`s must match section ids, which live in `Shell.astro` (the old comment wrongly said `index.astro`).
3. Avatar and socials are undecided placeholders.

Encoding options were offered to the user; none is in place yet.
