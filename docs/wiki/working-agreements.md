# Working agreements

How the user wants work on this project run. Each entry is dated.

- On 2026-12-03, the user asked that subagents use **DeepSeek V4.1 Flash**. In this environment the only matching model on 2026-12-03 was `opencode/deepseek-v4.1-flash-free`.
- On 2026-12-03, the user asked for **one commit per delegation step**, with messages written in the `caveman-commit` style (Conventional Commits, terse, why over what). The chief of staff commits after each subagent reports back.
  - The prototype rounds before this agreement (v1–v3) were built in one uncommitted working tree, so they couldn't be split. They landed together as `ckt.fyi@25c5cf1` on 2026-12-03.
  - Superseded on 2026-12-03: the user asked to see the bootstrap files separately from the changes, so the history was rewritten. `25c5cf1` was replaced by four commits whose final tree is identical:
    - `5a98c59` chore: bootstrap Astro minimal template
    - `1e3d073` build: add Tailwind v4 via Vite plugin
    - `e89342e` docs: add wiki decision log
    - `3b84464` feat: build visible-grid portfolio prototype

    Any reference to `25c5cf1` on another page means `3b84464`. The bootstrap commits were regenerated from a fresh `npm create astro` minimal template and `astro add tailwind`, not taken from the subagent's original scaffold.

## Subagent model change (2026-12-03)

- **Supersedes the DeepSeek V4.1 Flash rule above.** During the iDRS repo pass, every `opencode/deepseek-v4.1-flash-free` subagent stopped with "Free usage limit reached". A fresh `opencode/hy4-flash-free` subagent, which the user suggested, stopped with the same error, so the limit seems to cover the whole OpenCode free account.
- The user chose: **`claude-agent/claude-sonnet-5` for research** (repo analysis, judgment) and **`claude-agent/haiku` for mechanical edits** (e.g. dropping approved text into `content.ts`).
- Continuing a stopped session with a new `model` did not switch its model, so start fresh sessions instead.
