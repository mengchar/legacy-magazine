# 0003: Cloudflare Workers, code on GitHub

Date: 2026-11-24 · Status: Accepted (host picked 2026-11-24; builds from web/)

## Decision
Host on Cloudflare Workers (static assets plus one small server route), building from `web/`. Code lives in a new GitHub repo; the old site stays live until the domain is switched.

## Options considered
GitHub Pages, Netlify, Cloudflare Pages, Cloudflare Workers, Vercel.

## Why
Comments, newsletter signup and the later shop need small server functions, which GitHub Pages can't run. Cloudflare's free plan serves static files without a bandwidth cap and allows 100,000 function calls a day, far more than this site needs. Turnstile, the spam check on the comment form, is Cloudflare's own, so one account covers both.

Workers rather than Pages: the current Astro Cloudflare adapter no longer deploys to Pages, and Cloudflare recommends Workers for new projects. In practice it's the same: static files served from Cloudflare's network, the comment endpoint run as a function.

Netlify would also have worked; it was the simpler dashboard, but its free tier now meters usage in credits and Turnstile would still need a Cloudflare account.

## Ownership
Accounts (GitHub, Sanity, Cloudflare) are created in the maintainer's name and transferred to the client at handoff.
