# Prototype v3: chosen config

On 2026-12-03, a subagent applied the user's choices from [Prototype v2 variants](prototype-v2-variants.md). Nothing was committed, so these claims refer to the uncommitted working tree of `~/projects/ckt.fyi` on 2026-12-03.

## Changes (as of 2026-12-03, uncommitted)

- The "1024" dimension line was removed (`variants/marks/Dimension.astro` deleted). C lost it too, because C builds on B.
- `/` renders variant B. The A/B/C index moved to `/variants`.
- The defaults (sans labels, Geist, projects list, theme following the OS) live in `global.css`. The panel's CSS only adds the alternatives. The exception: both project layouts still render, so delete `ProjectsGrid` when the panel goes.
- The panel's localStorage key was bumped to `ckt-prototype-v3`.

## Overlap fix

- On desktop, section rules run from the column divider to the right viewport edge and never enter the left column. "+" ticks sit at the divider.
- The scroll check found a second bug. The sticky left column was confined to the whole page container, so on short windows it slid over the footer rule. Wrapping the two columns in their own element fixed it.
- No overlaps were found when scrolling in 20px steps at 1280×600, 1440×500, 1024×450 and 800×400 on `/`, `/a`, `/b` and `/c`.

## Grain

- Light mode got a separate, higher-contrast noise layer. The panel steps are Off / Low / Med / **Std** (new default) / High.
- Measured on light empty background: Std is about 2.5× the texture of v2 Med (sd 8.2 vs 3.3) and slightly darker (average 245.5 vs 246.6).
- Dark grain is unchanged and lifts `#0c0c0c` to about `#1b1b1b`.
- When I looked at the screenshots on 2026-12-03, the light grain at Std read as clearly visible, close to paper or static. It may be stronger than the user wants.

On 2026-12-03, the user approved v3 (committed as `ckt.fyi@25c5cf1`) and then asked for:
- Grain at **Med** in both light and dark.
- **Cal Sans** for headings. I took "headings" to mean the name and the section headings; this is my judgment call, not yet confirmed. On 2026-12-03 the user confirmed the large intro sentence stays in Geist.
- The **"Intro" menu link** removed. The Intro section itself stays.
- The user said "we can commit with this option". I took that as approval to remove variants A and C and the toggle panel. That's my judgment call, and it's recoverable from `25c5cf1`.

## Contrast change (judgment call, unconfirmed)

The muted grey in light mode was darkened (gray-500 lightness 55.1% → 52%). On the grain-darkened background it measured about 4.45:1, below WCAG AA's 4.5:1, and now measures about 5.2:1.

## Friction

- A detached preview server survived `pkill`. `astro preview stop` stopped it.
- A zsh loop didn't split an unquoted variable, so one batch of checks got the wrong arguments. The subagent fixed and reran them.
