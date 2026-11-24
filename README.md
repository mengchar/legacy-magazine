# Legacy Magazine

A personal magazine that publishes features, photo stories, videos and interviews in English, Simplified Chinese and Brazilian Portuguese. Built from scratch: an [Astro](https://astro.build) website, with content written in a standalone [Sanity](https://www.sanity.io) Studio.

| Folder | What it is | Runs at |
|---|---|---|
| [`web/`](web/) | The public website (Astro, static) | http://localhost:4321 |
| [`studio/`](studio/) | Sanity Studio, where articles are written and translated | http://localhost:3333 |
| [`docs/`](docs/) | Decision records ([`docs/decisions/`](docs/decisions/)) | |

Sanity project `pns2r1fr`, dataset `production`. Each folder has its own `package.json`; there's no workspace tooling.

## Running it

Requires Node 22.12 or newer.

```sh
# Website
cd web
npm install
npm run dev      # http://localhost:4321 (redirects to /en/)
npm run build    # static site in web/dist/, built from published Sanity content
npm run check    # type-check

# Studio
cd studio
npm install
npm run dev        # http://localhost:3333, sign in with your Sanity account
npm run typecheck
npm run deploy     # publish the Studio to <name>.sanity.studio (needs `npm run sanity -- login` first)
```

All scripts call each tool through `node ./node_modules/...` rather than its command name. This is deliberate: npm's Windows command shims break when the path contains `&` (as in `Projects & Code`). Calling Node directly works everywhere, including on the host.

**Layout work without content:** `PUBLIC_USE_SAMPLE_CONTENT=true npm run build` (in `web/`) builds with placeholder stories from `web/src/lib/sample-content.ts`. Never set this on the host.

## How content flows

1. She writes an article in the Studio (in English), then uses the **Translations** menu on the article to create the Chinese and Portuguese versions. Each language is its own document, linked by the translation plugin.
2. Publishing in the Studio makes the content public. The website is static, so it shows new content after the next build. (Once hosting is set up, a Sanity webhook will trigger that build automatically on publish.)
3. `web/src/lib/content.ts` fetches every published article with one GROQ query at build time. Pages only call functions in that file.

## Website (`web/`)

```
web/src/
  i18n/
    locales.mjs     languages (keep in sync with studio/languages.ts)
    ui.ts           interface strings per language, date formatting
  lib/
    sanity.ts       Sanity client (read-only, published content) and responsive image URLs
    content.ts      content layer: GROQ query and the functions pages use
    video.ts        YouTube/Vimeo URL parsing
    sample-content.ts  placeholder stories, only with PUBLIC_USE_SAMPLE_CONTENT=true
  layouts/BaseLayout.astro   html shell, masthead, language switcher, hreflang tags
  components/
    ArticleBody.astro       renders the Portable Text body
    portable-text/          one component per body block or text style from the Studio
    StoryCard, Figure, VideoEmbed, LanguageSwitcher
  pages/
    [lang]/index.astro            home page feed per language (empty state until the first story)
    [lang]/articles/[slug].astro  one page per story per language
  styles/
    tokens.css      colors, type, spacing: every design value lives here
    global.css      base styles
web/public/_redirects   root redirect for Netlify / Cloudflare Pages
```

The website uses `@sanity/client` directly rather than the `@sanity/astro` integration: that integration requires the whole Studio package as a dependency (it's built for Studios embedded in the site), and this Studio is standalone. See [decision 0008](docs/decisions/0008-sanity-setup.md).

## Studio (`studio/`)

```
studio/
  sanity.config.ts     plugins (structure, translations, Vision), new-article template
  sanity.cli.ts        project ID, dataset, deployment
  languages.ts         languages (keep in sync with web/src/i18n/locales.mjs)
  schemaTypes/
    documents/article.ts       a story: type, title, standfirst, cover, body, slug, author, date
    objects/block-content.ts   the body: text styles, lists, links, images, videos, pull quotes
    objects/figure.ts          image with alt text and caption
    objects/pullquote.ts
    objects/video.ts           YouTube or Vimeo link (videos are never uploaded to Sanity)
```

## Languages

- Every language has its own URL prefix: `/en/…`, `/zh/…`, `/pt-br/…`. The default language is prefixed too, so adding a language never changes existing URLs.
- **Add a language:** add it to `web/src/i18n/locales.mjs` and `studio/languages.ts`, then add its strings to `web/src/i18n/ui.ts`. The type checker flags any missing strings.
- **Articles:** one document per language. Translations share a `translationKey` (the translation plugin's metadata ID), which is how the language switcher and hreflang tags find them.
- **Untranslated stories** still appear in every language's feed, shown in their original language with a language label. They don't get a URL in languages they haven't been translated into.
- Chinese uses system fonts listed first in the font stack (see `web/src/styles/tokens.css`). The Chinese and Portuguese interface strings are drafts for her to review.
- CSS uses logical properties (`margin-inline`, `padding-block`, `inset-inline-start`), so layouts mirror automatically for right-to-left languages. Keep it that way.

## Hosting

Netlify or Cloudflare Pages (to be picked at deploy time), building from `web/`, with the code on GitHub. Both are free at this size, can run the small server functions comments will need, and give a preview link for every change. Accounts are created in the maintainer's name and transferred to the client at handoff.

## Before launch

- [ ] Set `site` in `web/astro.config.mjs` to the real domain (canonical and hreflang URLs use it)
- [ ] Deploy the Studio (`npm run deploy` in `studio/`) and invite her to the Sanity project
- [ ] Connect the host and add a Sanity webhook that rebuilds the site on publish
- [ ] Replace placeholder tokens and fonts in `web/src/styles/tokens.css`
- [ ] Point the domain at the host; keep the old site live until then

## Decisions

Recorded in [`docs/decisions/`](docs/decisions/), and mirrored in the project's Notion Decision log.
