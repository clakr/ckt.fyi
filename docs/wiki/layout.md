# Layout

On 2026-12-03, the user chose a two-column layout:

- **Column 1:** avatar, menu links.
- **Column 2:** short intro, experience, projects.

On 2026-12-03, the user picked **1024px** max width over 768px. The reason: at 768px the right column would be about 500px wide, which is too narrow next to a left column.

Mobile behaviour hasn't been decided yet (as of 2026-12-03). [Prototype v1](prototype-v1.md) stacks the columns below 768px as a placeholder choice.

See also: [Design direction](design-direction.md), [Content](content.md).

## Horizontal scroll on iOS Safari (2026-12-05)

- The user saw the page scroll sideways into empty space on an iPhone 17 in Safari. The full-bleed divider lines (`rule-t`, `rule-b`) reach 100vw past each side, and iOS Safari ignored `overflow-x: clip` on `<html>`.
- Fix: a `<div class="overflow-x-clip">` wraps the page in `Layout.astro`. `overflow` on `<html>` or `<body>` is applied to the whole viewport, which is where iOS fails; tested in WebKit, `<body>` still left the page 803px wide on a 402px screen. The wrapper brings it to 402px, and the sticky sidebar still works.
