# 0002: Sanity as the CMS

Date: 2026-11-24 · Status: Accepted

## Decision
Content is written and published in Sanity Studio and pulled into Astro at build time.

## Options considered
- **Markdown in the repo:** free and simple, but the client would need git to publish.
- **Keystatic (git-based CMS):** free and content stays in the repo, but images live in git, linking translations is manual, and editing online needs a GitHub account.
- **Sanity (hosted headless CMS):** a hosted editor, an image CDN, and side-by-side translation support.

## Why
The client publishes herself, once a month or every two months, in more than one language, and the maintainer may step away after 3 months. Sanity's hosted editor keeps working without a developer, its free tier covers this volume, and its image pipeline suits photo-heavy pieces.

## Trade-offs
One more vendor account and some dependence on Sanity as a company. She can export all content at any time. The rest of the code only talks to `src/lib/content.ts`, so a CMS change touches one file.
