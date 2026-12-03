# Prototype v2 variants

On 2026-12-03, a subagent built three variants so the user could compare lines-as-structure against lines-as-decoration. Nothing was committed, so these claims refer to the uncommitted working tree of `~/projects/ckt.fyi` on 2026-12-03. Builds on [Prototype v1](prototype-v1.md).

## Variants (as of 2026-12-03, uncommitted)

- `/a` **Structure only**: lines only at real edges (container edges, column divider, full-width section rules).
- `/b` **Structure + marks**: A, plus "+" ticks where lines cross and a "1024" dimension line in the top band (desktop only).
- `/c` **Structure + geometric decoration**: B, plus pixel dither on two dividers, a faint 8px dot grid in the top band, and a corner-bracket frame around the avatar.
- `/` is an index page that links to each variant.

## Toggle panel (prototype only, to remove before launch)

- `src/prototype/`, saved in localStorage.
- Labels: mono caps / sans.
- Font: system / Inter / Geist (the subagent chose Geist as the third option; it comes with Geist Mono).
- Projects: 2-column box grid / list with rules.
- Grain: off / low / medium.
- Theme: system / light / dark. Colours use CSS `light-dark()` tokens instead of v1's `dark:` classes.

## Code layout for pruning

- The shared skeleton is in `src/components/Shell.astro`.
- B's marks are in `src/components/variants/marks/`; C's decoration is in `src/components/variants/decor/`.
- The two Projects layouts are separate components in `src/components/sections/`.
- Three `@fontsource-variable` packages were added; drop the fonts that aren't chosen.

## Screenshots

`~/projects/ckt.fyi/.prototype-shots/{a,b,c}-desktop-{light,dark}.png`. The folder is gitignored.

## Friction

- The dev server cached a failed import and returned 500 on every route until it was restarted.
- The subagent reused v1's screenshot script, which works through Chrome's debugging protocol. It's ad hoc and lives in the subagent's scratch folder.

## Decision status

~~As of 2026-12-03, the user hasn't picked a variant or settled the toggle choices.~~ Superseded by the entry below.

On 2026-12-03, the user reviewed `/b` in the in-app browser and chose:
- **Variant B** ("+" ticks where lines cross), but **without the "1024" dimension line**.
- **Labels:** sans. **Font:** Geist. **Projects:** list with rules.
- **Grain:** medium as the starting point, but they said it still isn't visible enough in the light theme.
- **Theme:** the user said "except the theme". I read that as not pinning light (their panel had Light selected) and keeping system light/dark. This is my interpretation and still needs their confirmation. On 2026-12-03 the user confirmed it: the theme follows the OS setting.
- **Bug they reported:** the section rules cross behind the left-column menu. Their panel was on Light, and the rule at the Intro/Experience boundary ran through the "Intro" menu item.
