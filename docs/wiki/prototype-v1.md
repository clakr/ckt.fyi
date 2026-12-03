# Prototype v1

On 2026-12-03, a subagent built the first layout prototype. Nothing was committed, so these claims refer to the uncommitted working tree of `~/projects/ckt.fyi` on 2026-12-03.

## What it built (as of 2026-12-03, uncommitted)

- Astro 7 + Tailwind v4 via `@tailwindcss/vite`. `npm run build` passed.
- A 1024px container with a 240px left column (sticky on desktop) and a fluid right column.
- Hairline rules in tailwindcss.com's values (`gray-950/5` light, `white/10` dark) frame the container edges and the column divider. Section rules run to the viewport edges, with "+" tick marks where lines cross.
- An inline SVG grain background at 3.5% opacity in light mode (6% made `#fbfbfb` look grey) and 8% in dark mode.
- `#fbfbfb` / `#0c0c0c` backgrounds; dark mode via `prefers-color-scheme`.
- All copy in `src/data/content.ts` as TODO placeholders.

## Judgment calls the subagent flagged, not yet confirmed by the user

- Below 768px the columns stack (provisional; see [Layout](layout.md)).
- System fonts, not Inter or OpenMono.
- Small uppercase monospace labels for section headings, dates and the footer.
- Projects shown as a 2-column grid of hairline boxes.
- A single 6px pixel-dither checkerboard under the divider above Projects (see [Design direction](design-direction.md)).
- The scaffold brought in `AGENTS.md`, `README.md` and `.vscode/`; they may need trimming before the first commit.

## Friction

- Astro's create command refuses a non-empty directory, so the subagent scaffolded in its scratch folder and copied the result in.
- Headless Chrome froze when forced into light mode with a command-line flag. The subagent worked around it with a script that sets light mode through Chrome's debugging protocol.
- opencode.ai's nav is built by JavaScript, so the raw HTML didn't show it.
