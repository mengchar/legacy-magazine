# 0004: Multilingual from day one

Date: 2026-11-24 · Status: Accepted

## Decision
- Every language gets a URL prefix, including the default (`/en/`, `/zh/`, `/pt-br/`).
- Articles are one document per language, linked by a shared `translationKey`.
- Interface strings live in `src/i18n/ui.ts`; dates are formatted per language.
- Untranslated stories appear in every feed in their original language, labeled.
- CSS uses logical properties so right-to-left languages mirror automatically.

## Options considered
- **Prefixes vs subdomains vs separate domains:** prefixes are simplest and best for search; separate domains cost more.
- **One document per language vs one document with a field per language:** separate documents let each translation be published on its own schedule and diverge in wording.
- **Translate widget:** rejected; poor quality and invisible to search engines.

## Why
Adding languages to a site built for them is cheap; retrofitting changes URLs, templates and content structure. The client asked for the same articles in several languages.

## Open
Languages (2026-11-24): English, Chinese and Brazilian Portuguese; she translates every article herself. Simplified vs Traditional Chinese is still to be confirmed (Simplified assumed: `zh-Hans`).

## Chinese typography
System fonts, Chinese first in the stack: a Chinese web font is several megabytes, and mixing a Latin face with a Chinese fallback in one line gives uneven line spacing. Mac gets Songti (serif); Windows gets Microsoft YaHei (sans), since its only bundled serif, SimSun, is hard to read at text sizes. Chinese text gets more line spacing and no synthesized bold or italics.
