# Legacy Magazine

A personal magazine that publishes features, photo stories, videos and interviews in English, Chinese (Simplified) and Brazilian Portuguese. Built from scratch with [Astro](https://astro.build). The content will come from [Sanity](https://www.sanity.io) (not connected yet).

Status: **scaffold**. Layouts run on placeholder content (`src/lib/sample-content.ts`) until the Sanity project exists.

## Running it

Requires Node 22.23 or newer.

```sh
npm install
npm run dev      # local site at http://localhost:4321 (redirects to /en/)
npm run build    # static site in dist/
npm run preview  # serve the built site
npm run check    # type-check .astro and .ts files
```

The npm scripts call `node ./node_modules/astro/bin/astro.mjs` rather than `astro`. This is deliberate: npm's Windows command shims break when the project path contains `&` (as in `Projects & Code`). Calling Node directly works everywhere, including on the host.

## How it's organized

```
src/
  i18n/
    locales.mjs     languages: the one place to add or change a language
    ui.ts           interface strings per language, date formatting
  lib/
    content.ts      content layer: the only code that knows where content comes from
    sample-content.ts  placeholder stories (delete once Sanity is connected)
  layouts/BaseLayout.astro   html shell, masthead, language switcher, hreflang tags
  components/       StoryCard, ArticleBody (renders body blocks), Figure, VideoEmbed, LanguageSwitcher
  pages/
    [lang]/index.astro            home page feed per language
    [lang]/articles/[slug].astro  one page per story per language
  styles/
    tokens.css      colors, type, spacing: every design value lives here
    global.css      base styles
public/_redirects   root redirect for Netlify / Cloudflare Pages
docs/               decisions and guides (start with docs/decisions/)
```

## Languages

- Every language has its own URL prefix: `/en/…`, `/zh/…`, `/pt-br/…`. The default language is prefixed too, so adding a language never changes existing URLs.
- **Add a language:** add it to `src/i18n/locales.mjs` (with `dir: 'rtl'` for right-to-left languages), then add its strings to `src/i18n/ui.ts`. The type checker flags any missing strings.
- **Articles:** one document per language. Translations share a `translationKey`, which is how the language switcher and hreflang tags find them.
- **Untranslated stories** still appear in every language's feed, shown in their original language with a language label. They don't get a URL in languages they haven't been translated into.
- CSS uses logical properties (`margin-inline`, `padding-block`, `inset-inline-start`), so layouts mirror automatically for right-to-left languages. Keep it that way.

Languages: English, Simplified Chinese and Brazilian Portuguese. Simplified (rather than Traditional) Chinese is still to be confirmed with the client. Chinese uses system fonts listed first in the font stack (see `src/styles/tokens.css`); the Chinese and Portuguese interface strings are drafts for her to review.

## Content model (planned for Sanity)

| Field | Notes |
|---|---|
| `kind` | `article` (feature), `interview`, `photo-story` |
| `title`, `dek` | headline and standfirst |
| `author`, `publishedAt` | |
| `cover` | image with alt text |
| `collection` | optional theme or issue, so collections can be added later |
| `body` | rich text: paragraphs, headings, pull quotes, interview questions and answers, images with captions, YouTube/Vimeo videos |
| `lang`, `translationKey`, `slug` | one document per language, linked by `translationKey` |

## Hosting

Netlify or Cloudflare Pages (to be picked at deploy time), with the code on GitHub. Both are free at this size, can run the small server functions comments and the newsletter will need, and give a preview link for every change. Accounts should be in the client's name, with the maintainer added as a collaborator.

## Before launch

- [ ] Set `site` in `astro.config.mjs` to the real domain (canonical and hreflang URLs use it)
- [ ] Connect Sanity in `src/lib/content.ts` and delete `sample-content.ts`
- [ ] Replace placeholder tokens and fonts in `src/styles/tokens.css`
- [ ] Confirm languages in `src/i18n/locales.mjs`
- [ ] Point the domain at the host; keep the old site live until then

## Decisions

Recorded in [`docs/decisions/`](docs/decisions/), and mirrored in the project's Notion Decision log.
