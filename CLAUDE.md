@web/AGENTS.md

# Project conventions

Legacy Magazine: a personal magazine (features, interviews, photo stories, video) in English, Simplified Chinese and Brazilian Portuguese. Two apps: `web/` (Astro website) and `studio/` (standalone Sanity Studio, project pns2r1fr, dataset production). See README.md for structure and docs/decisions/ for why things are the way they are.

- Read `docs/session-log.md` at the start of a session and add an entry at the end: work happens on several devices and this is the only shared context.
- Run npm scripts from inside `web/` or `studio/`, not `npx astro`, `npx sanity` or `astro`: the path contains `&`, which breaks npm's Windows shims. The scripts call each tool through Node.
- Before calling a change done: `npm run check` and `npm run build` in `web/`; `npm run typecheck` and `npm run sanity -- schema validate` in `studio/` if the Studio changed.
- Use the sanity-best-practices skill (`.agents/skills/sanity-best-practices`) for schema, GROQ, Portable Text and localization work.
- Pages never fetch content directly; everything goes through `web/src/lib/content.ts`.
- No hard-coded colors, fonts or spacing in components: use the custom properties in `web/src/styles/tokens.css`.
- CSS uses logical properties only (`margin-inline`, `padding-block`, `inset-inline-start`, `text-align: start`), so right-to-left languages work.
- Every interface string goes in `web/src/i18n/ui.ts` for every language; never hard-code UI text in a component.
- Languages are listed in both `web/src/i18n/locales.mjs` and `studio/languages.ts`; change both together.
- Article text is one Sanity document per language, linked by the translation plugin.
- Schema fields are named for what they mean, not how they look.
- New body block types need a component in `web/src/components/portable-text/` and a mapping in `ArticleBody.astro`.
- Never upload video to Sanity; store YouTube/Vimeo links.
- New decisions get a file in `docs/decisions/` and a row in the Notion Decision log.
