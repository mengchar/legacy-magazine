# 0001: Astro as the framework

Date: 2026-11-21 · Status: Accepted

## Decision
Build the site with Astro, styled with plain CSS and design tokens (no Tailwind).

## Options considered
- **Astro:** made for content sites; sends almost no JavaScript by default; built-in language routing and image handling; deploys as a static site.
- **Next.js:** more than this site needs unless it grows accounts, paywalls or app-like features.
- **WordPress or Ghost:** quick to launch, but not "from scratch"; Ghost hosting costs money and WordPress needs constant security updates.
- **Hand-written HTML:** every new article would mean copying markup by hand.

## Why
A magazine site is mostly reading. Astro makes fast, accessible pages with very little to maintain, and works with any CMS. Plain CSS with tokens leaves room for a distinctive editorial look; Tailwind tends to look generic.
