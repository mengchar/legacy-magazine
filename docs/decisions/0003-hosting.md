# 0003: Netlify or Cloudflare Pages, code on GitHub

Date: 2026-11-24 · Status: Accepted (exact host picked at deploy time; builds from web/)

## Decision
Host on Netlify or Cloudflare Pages. Code lives in a new GitHub repo; the old site stays live until the domain is switched.

## Options considered
GitHub Pages, Netlify, Cloudflare Pages, Vercel.

## Why
Comments, newsletter signup and the later shop need small server functions, which GitHub Pages can't run. Both choices are free at this size, rebuild the site when content is published, and give a preview link for every change.

## Ownership
Repo, Sanity project and hosting should be in the client's name with the maintainer as collaborator, so a handoff needs no transfers.
