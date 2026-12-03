# Legacy Magazine

A personal magazine that publishes features, photo stories, videos and interviews in English, Simplified Chinese and Brazilian Portuguese. Built from scratch: an [Astro](https://astro.build) website on Cloudflare Workers, with content written in a standalone [Sanity](https://www.sanity.io) Studio.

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
npm run deploy   # build and deploy to Cloudflare (needs `npm run wrangler -- login` first)

# Studio
cd studio
npm install
npm run dev        # http://localhost:3333, sign in with your Sanity account
npm run typecheck
npm run deploy     # publish the Studio to <name>.sanity.studio (needs `npm run sanity -- login` first)
```

All scripts call each tool through `node ./node_modules/...` rather than its command name. This is deliberate: npm's Windows command shims break when the path contains `&` (as in `Projects & Code`). Calling Node directly works everywhere, including on the host.

**Local settings:** copy `web/.env.example` to `web/.env` (public values) and `web/.dev.vars.example` to `web/.dev.vars` (secrets; git-ignored). Both use Cloudflare's published Turnstile test keys, which always pass. `npm run preview` reads secrets from `web/dist/server/.dev.vars`, so copy the file there after building to test the comment endpoint.

**Layout work without content:** `PUBLIC_USE_SAMPLE_CONTENT=true npm run build` (in `web/`) builds with placeholder stories from `web/src/lib/sample-content.ts`. Never set this on the host.

## How content flows

1. She writes an article in the Studio (in English), then uses the **Translations** menu on the article to create the Chinese and Portuguese versions. Each language is its own document, linked by the translation plugin.
2. Publishing in the Studio makes the content public. The website is static, so it shows new content after the next build. (Once hosting is set up, a Sanity webhook will trigger that build automatically on publish.)
3. `web/src/lib/content.ts` fetches every published article, with its approved comments, in one GROQ query at build time. Pages only call functions in that file.

## Comments

1. A reader fills in the form at the end of an article (name and comment; nothing else is collected).
2. `web/src/pages/api/comments.ts`, the site's only server route, checks the form with Cloudflare Turnstile and saves the comment to Sanity **as a draft**. Drafts are private, so nothing a reader sends is public yet.
3. She opens **Comments to approve** in the Studio. **Publish** approves a comment, **Delete** rejects it.
4. The approved comment appears on the site after the next build.

Comments belong to one language version of an article. The form is hidden unless `PUBLIC_TURNSTILE_SITE_KEY` is set, and the Turnstile script loads only when a reader starts typing. See [decision 0009](docs/decisions/0009-comments.md).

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
    Comments.astro          approved comments and the comment form
    StoryCard, Figure, VideoEmbed, LanguageSwitcher
  pages/
    api/comments.ts               receives the comment form (runs on demand; everything else is static)
    [lang]/index.astro            home page feed per language (empty state until the first story)
    [lang]/articles/[slug].astro  one page per story per language
  styles/
    tokens.css      colors, type, spacing: every design value lives here
    global.css      base styles
web/public/_redirects   root redirect for Cloudflare
web/wrangler.jsonc       Cloudflare Worker name and settings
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
    documents/comment.ts       a reader's comment (created by the website, approved by publishing)
  structure.ts         left-hand menu: articles, comments to approve, approved comments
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

Cloudflare Workers, building from `web/`: static pages are served from Cloudflare's network, and the comment endpoint runs as a function. Free at this size. The code is on GitHub. Accounts are created in the maintainer's name and transferred to the client at handoff. See [decision 0003](docs/decisions/0003-hosting.md).

Settings on Cloudflare:

| Name | Kind | What it is |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | build variable | Turnstile site key (Cloudflare dashboard → Turnstile) |
| `TURNSTILE_SECRET_KEY` | secret | Turnstile secret key |
| `SANITY_WRITE_TOKEN` | secret | Sanity API token with Editor rights (sanity.io/manage → API → Tokens), used only to save comments |

Set secrets with `npm run wrangler -- secret put <NAME>` or in the Cloudflare dashboard, never in a file in the repo.

## Before launch

- [x] Set `site` in `web/astro.config.mjs` to the real domain (legacynarrative.me)
- [x] Deploy the Studio: https://legacynarrative.sanity.studio
- [x] Invite her to the Sanity project (she's an Administrator)
- [ ] Connect the repo to Cloudflare Workers (root `web/`, build `npm run build`, deploy `npx wrangler deploy`)
- [x] Create the Sanity write token (Editor)
- [ ] Create the Turnstile widget; set the three settings above on Cloudflare
- [ ] Add a Sanity webhook that rebuilds the site when articles or comments are published
- [ ] Replace placeholder tokens and fonts in `web/src/styles/tokens.css`
- [ ] Point the domain at the host; keep the old site live until then

## Decisions

Recorded in [`docs/decisions/`](docs/decisions/), and mirrored in the project's Notion Decision log.
