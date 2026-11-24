@AGENTS.md

# Project conventions

Legacy Magazine: a personal magazine (features, interviews, photo stories, video) in English, Simplified Chinese and Brazilian Portuguese. See README.md for structure and docs/decisions/ for why things are the way they are.

- Run npm scripts, not `npx astro` or `astro`: the path contains `&`, which breaks npm's Windows shims. `npm run dev`, `npm run build`, `npm run check`.
- Run `npm run check` and `npm run build` before calling a change done.
- Pages never fetch content directly; everything goes through `src/lib/content.ts`.
- No hard-coded colors, fonts or spacing in components: use the custom properties in `src/styles/tokens.css`.
- CSS uses logical properties only (`margin-inline`, `padding-block`, `inset-inline-start`, `text-align: start`), so right-to-left languages work.
- Every interface string goes in `src/i18n/ui.ts` for every language; never hard-code UI text in a component.
- Article text is one document per language, linked by `translationKey`.
- New decisions get a file in `docs/decisions/` and a row in the Notion Decision log.
