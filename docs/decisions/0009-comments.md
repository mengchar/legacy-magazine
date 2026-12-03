# 0009: Comments stored in Sanity, approved by her

Date: 2026-11-24 · Status: Accepted

## Decision
- Readers comment through a form at the end of each article (one comment thread per language version).
- A small server route (`web/src/pages/api/comments.ts`, a Cloudflare Worker) checks the form with Cloudflare Turnstile, then saves the comment in Sanity **as a draft**.
- Drafts are private. She sees new comments in the Studio under **Comments to approve**: Publish approves, Delete rejects.
- The site shows approved comments after its next build (the same rebuild-on-publish webhook as articles).
- Only a name and the comment are collected: no email, no accounts.

## Options considered
- **Hosted comment services** (Disqus, Hyvor, Commento): no code, but ads or monthly fees, tracking scripts, and comments live outside her content.
- **Giscus / utterances** (GitHub Discussions): free, but readers need a GitHub account, which a magazine audience mostly won't have.
- **Comments in Sanity, moderated in the Studio** (chosen): free, everything she manages is in one place, and nothing goes public without her say.

## Why
She already works in the Studio, so moderation needs no new tool. Saving as drafts means even a spam wave never reaches the site. Turnstile is free, privacy-friendly (no image puzzles, no ad tracking) and only loads when a reader starts typing a comment.

## Trade-offs
- An approved comment appears after the site rebuilds (a minute or two), not instantly.
- No replies or threads at launch; can be added with a "reply to" reference later.
- Needs two secrets on the host: a Sanity token with Editor rights and the Turnstile secret key. The token can write any content, so it lives only in Cloudflare's secret store.
