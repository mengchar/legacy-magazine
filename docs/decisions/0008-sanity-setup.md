# 0008: Two folders, standalone Studio, plain Sanity client

Date: 2026-11-24 · Status: Accepted

## Decision
- The repo has two apps side by side: `web/` (the Astro site) and `studio/` (a standalone Sanity Studio). No workspace tooling; each has its own dependencies.
- Articles use document-level translation (`@sanity/document-internationalization`): one document per language, linked by a translation metadata record.
- The website reads Sanity with `@sanity/client` directly, not the `@sanity/astro` integration.
- The body is Portable Text with semantic styles (normal, section heading, interview question) and custom blocks (image, video, pull quote), rendered by `astro-portabletext`.

## Options considered
- **Studio embedded in the website** (at `/admin`): one deploy, but slower builds, Studio updates tied to site deploys, and no Studio auto-updates. Sanity recommends standalone.
- **`@sanity/astro`:** gives a `sanity:client` module and hooks for live preview, but requires the full `sanity` package, React and styled-components as dependencies of the website. That only makes sense for an embedded Studio.
- **Field-level translation** (every field holds all languages): good for shared data like categories, but articles are published per language and their wording diverges, so document-level fits.
- **Languages stored as documents in Sanity** (Sanity's suggested pattern): lets editors manage languages, but these three are fixed and the website needs them at build time anyway. They're listed in code in both apps instead.

## Why
Matches Sanity's recommended monorepo layout, keeps the website's install small, and gives her a "Translations" menu on each article to create and switch between language versions.

## Trade-offs
- Languages are defined in two places (`studio/languages.ts`, `web/src/i18n/locales.mjs`) and must be kept in sync.
- No live preview yet; she sees changes on the site after a rebuild. `@sanity/astro` or Visual Editing can be added later if she wants it.
