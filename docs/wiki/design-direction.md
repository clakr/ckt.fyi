# Design direction

On 2026-12-03, the user set the design direction:

- **Minimal.**
- **Lines like https://tailwindcss.com/**: thin hairline rules that frame columns and sections and show the layout grid. These often extend past the content to the edge of the screen, with small marks where they cross. The style is usually called "visible grid", "blueprint", or "wireframe", from the Swiss / International Typographic Style. On 2026-12-03 the user asked whether this counts as "geometric design". The answer given: not really, since geometric design usually means decorative shapes and patterns.
- **Noise in the background**: a grain/noise texture.

On 2026-12-03, the user accepted this name for the direction: **minimal, visible-grid, technical, with noise for warmth**. Without the grain the style can feel cold and clinical; the grain makes it read like a physical surface.

Open as of 2026-12-03: whether the lines only show structure or are also decoration. The user asked to see prototypes before deciding (see [Prototype v2 variants](prototype-v2-variants.md)).

On 2026-12-03, the user added **https://opencode.ai/** as a second inspiration for the line/"geometric" direction. On 2026-12-03 I read the page's HTML only, not a visual render, and noted:
- A framed layout with a left sidebar for the logo and nav, which matches the left column in our [layout](layout.md). Its section spacers use a "line" style.
- Nav items are numbered in brackets, like `[01] Docs`, in a monospace font (OpenMono) next to Inter for body text. External links get a tiny arrow icon.
- 6px pixel-dither patterns (crisp-edge SVG squares) for reveal animations and some spacers.
- A near-white background (`#fbfbfb`) and near-black dark mode (`#0c0c0c`).

On 2026-12-03, the user dropped the bracketed numbered menu (`[01] …`). Their reason: it suits opencode because opencode started as a TUI-only agent harness, but it doesn't fit a personal portfolio.

See also: [Layout](layout.md).
