# Step: oxfmt and oxlint

On 2026-12-03 the user asked to install and wire in oxfmt and oxlint. A subagent (DeepSeek V4.1 Flash) did it, following the oxc.rs docs.

## As of `ckt.fyi@8df9ac3`

- `ckt.fyi@14a1967` (tooling): `oxfmt@0.81.0`, `oxlint@1.96.0`, and `@astrojs/compiler-rs@0.5.3`, which oxfmt needs to format `.astro`. Configs are `.oxfmtrc.json` and `.oxlintrc.json`, and `.vscode/extensions.json` recommends `oxc.oxc-vscode`.
- `ckt.fyi@8df9ac3` (formatter output only). oxfmt's defaults (double quotes, semicolons, 2 spaces, width 100) already matched `src/`, so no style overrides were set.
- Scripts: `npm run lint`, `npm run fmt`, `npm run fmt:check`. All exit 0.
- oxlint plugins: eslint, typescript, unicorn, oxc, import. No type-aware linting, because it needs `oxlint-tsgolint`.
- Coverage gaps: oxlint doesn't lint `.astro` templates (frontmatter and `<script>` only) or CSS. oxfmt skips `docs/wiki/**`.
- No `check` script: `astro check` needs `@astrojs/check` and `typescript`, which weren't added.

## Notes

- The user's Neovim uses oxfmt 0.43.0 from Mason, but the project pins 0.81.0, so saving from Neovim may format differently.
- The user typed their real name into `src/data/content.ts` during this step. That edit was left uncommitted for the user.
- On 2026-12-03 the user said the no-comments constraints are "settled". I took that to mean no encodings (see [no-comments step](step-no-comments.md)). This is unconfirmed.
