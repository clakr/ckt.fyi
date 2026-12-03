# Step: Med grain, Cal Sans, menu tweak

On 2026-12-03, a subagent (DeepSeek V4.1 Flash) applied the user's follow-ups from [Prototype v3](prototype-v3-chosen-config.md). This step comes after the pruning commit `ckt.fyi@6c10008`, which removed variants A and C, the panel, `ProjectsGrid`, Inter and Geist Mono.

## As of `ckt.fyi@98bef11`

- **Grain:** the original v2 Med CSS was never committed, so light Med was rebuilt to match its recorded measurements. It came out at avg 246.45 and sd 3.46, against v2's 246.6 and 3.3. Dark is unchanged from v3. The grain-level variables were removed.
- **Cal Sans:** self-hosted via `@fontsource/cal-sans@5.3.0` as a `--font-heading` token. It's used for the name (14px) and the section and group labels (13px, weight 400, the only weight available). The intro sentence and body stay Geist, as the user confirmed on 2026-12-03.
- **Menu:** the "Intro" link was removed. The `#intro` section stays.
- **Muted grey:** it stays darkened (52%). The original 55.1% measures 4.498:1 on the Med background, just under 4.5:1.

## Open observations

- On 2026-12-03, the user reviewed the dark-mode grey and the small Cal Sans sizes and said "this is fine". Both stay as they are at `98bef11`.
- The dark background measured about 30.6 average in the new capture, against about 27 in the 2026-12-03 v3 capture, even though the dark CSS was identical. The subagent blamed differences in the capture setup. When I looked on 2026-12-03, it read as dark grey rather than near-black `#0c0c0c`. The user hasn't commented on this.

## Friction

- The browse screenshot tool only saves inside its own file roots, so captures had to be copied into `.prototype-shots/`. This is the third round in a row with screenshot workarounds.
- Grain tuning took several rounds of injecting CSS and measuring crops.
