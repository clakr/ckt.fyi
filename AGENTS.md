## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project rules

- Content lives in `src/data/content.ts`. Don't invent content; ask the owner.
- Before committing, run `npm run fmt` and `npm run fmt:check`, and verify with `npm run build`.
- Commit messages follow Conventional Commits.
- Pushing to `main` deploys to production through Workers Builds.
- Record decisions in `docs/wiki/`. Date every claim or cite a commit, and strike through superseded claims instead of rewriting them.
