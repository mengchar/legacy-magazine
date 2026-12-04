# Session log

Work happens on more than one device, and a Claude session on one can't see the others. This file carries the context. Read it at the start of a session; add an entry at the end, newest first, and commit and push it with the work.

Keep entries short: what was done, what's unfinished or uncommitted, what comes next. The fuller record (client brief, decision log, session notes) is the Legacy Magazine page in Notion.

## Current state

Update this section whenever it changes.

- Main work happens on one main device. Other machines only pull, or push small things. Label entries "main device" or "second Mac".
- Launch target: Friday 2026-12-11 (moved on 2026-12-04 from Friday 2026-12-04), with no articles (site plus her editor).
- Stack: `web/` (Astro on Cloudflare Workers) and `studio/` (Sanity, project `pns2r1fr`, dataset `production`). Code on GitHub (`mengchar/legacy-magazine`).
- Domain: legacynarrative.me, registered with her at Namecheap, DNS on Cloudflare since 2026-11-27. The old GitHub Pages site still serves from it until launch.
- Branches: `main` holds the site and, since 2026-12-04, a copy of the design work in `docs/` (`moodboard/`, `moodboard-games/`, `prototype-frosted-cards/`, `prototype-glass-keys/`). `docs/moodboard` is where that work started; it isn't merged and predates `web/` + `studio/`.
- The GitHub repo is public, so the design files (including her photos, `her-*.jpg`) are visible to anyone; Charles chose to leave it that way (2026-12-04).
- Studio: live at https://legacynarrative.sanity.studio (schema deployed 2026-12-02).
- Sanity: she's an Administrator on the project; the Editor token for comments exists (kept by Charles, not in the repo).
- Hosting: the repo is connected to Cloudflare Workers Builds. The Worker `legacy-narrative` builds from `main` and is live at https://legacy-narrative.mengchar.workers.dev (first build 2026-12-02).
- Waiting on Charles: confirm the runtime secrets (`TURNSTILE_SECRET_KEY`, `SANITY_WRITE_TOKEN`) and the `PUBLIC_TURNSTILE_SITE_KEY` build variable are set; add the workers.dev address to the Turnstile widget's hostnames.
- Waiting on her: homepage choice (glass grid or tabletop games), what the homepage shows with no articles, contact form or email, how much sound, handwritten labels per language. Questions are in the Notion brief under "Still open".
- Next: send one real comment end to end, show her the prototypes on `docs/moodboard`, then build the chosen homepage and the piano menu.

## Entries

### 2026-12-04 · main device

- Launch moved one week, from Friday 2026-12-04 to Friday 2026-12-11. Updated here, in Notion (project dates, brief) and in Claude's notes.
- Copied the four design folders from `docs/moodboard` into `main` under `docs/`, so they show on every device. The branch's outdated `launch.json` was left out; the site build ignores `docs/`. The piano-key menu prototype is `docs/prototype-glass-keys/index.html`.
- Glass keys now has two versions to compare: `index.html` (A, the original angled wave, unchanged) and `top-down.html` (B: seen from straight above, wave 0, drift 0.03 instead of 0.14, a 2 s reverb at low level instead of the 7 s wash). In B a pressed key shows depth by shrinking slightly, and black keys cast a soft shadow. Not committed yet.
- Both glass-keys versions now share a much softer grand-piano voice: rounded attack, few overtones, a warm filter, three detuned strings, a near-silent hammer, about two-thirds the old volume. Each version keeps its own reverb (A long, B short).
- B's handwritten labels (same fonts as A in code) are now sized from A's scale, so they come out the same size and weight instead of about twice as large.
- B's labels now have A's 30° slant. In both versions the label fallback fonts are joined-up scripts first (Segoe Script, Snell Roundhand, Brush Script MT), so labels read as script even when the web font can't load (as in the offline preview).
- Label web font for English and Portuguese switched from Nothing You Could Do (print handwriting) to Dancing Script 400, its lightest weight (joined-up script) in both versions, at Charles's request. Chinese stays Long Cang. Not yet seen with the real font loaded.
- Published both versions as one private Claude artifact, "Glass Keys prototypes" (https://claude.ai/artifact/WYECJxtuRZDDFwt7FVgprT), with A and B linking to each other. Charles shares it from claude.ai. If the local files change, republish (slug ef3535af-d74e-437c-8bd0-f51e0149fc68).

### 2026-12-02 · main device (evening)

- First Cloudflare build is live at https://legacy-narrative.mengchar.workers.dev. Checked: `/` redirects to `/en/`; all three languages show the empty state; unknown pages return 404; no console errors; canonical and hreflang links use legacynarrative.me. The comment endpoint rejects bad requests and catches the bot trap. Whether the secrets are set can't be seen from outside.
- The Worker on Cloudflare is named `legacy-narrative`, so `web/wrangler.jsonc` now uses that name too. Otherwise a local `npm run deploy` would create a second Worker without the secrets.

### 2026-12-02 · main device (later)

- Set `site` in `web/astro.config.mjs` to https://legacynarrative.me; canonical and hreflang links now use it.
- Deployed the Sanity schema and the Studio to https://legacynarrative.sanity.studio (`studioHost` and `appId` saved in `studio/sanity.cli.ts`). The Sanity login on this machine was already done.
- Charles added her to the Sanity project as an Administrator and created the Editor API token for comments.

### 2026-12-02 · main device

- Pulled `main` (session log, CLAUDE.md rule) and reviewed `docs/moodboard` without merging it.
- `docs/moodboard` branches from the first commit (`cf8c1be`), before the `web/` + `studio/` split. A trial merge into `main` conflicts only in `.claude/launch.json`: the branch's "site" entry points at the old root layout, while the two new preview entries (moodboard, glass-keys) are fine. They use `python3`, which may not exist on Windows.
- The prototypes work: in frosted cards, hover clears one block; glass keys has no console errors, handles reduced motion and has a sound toggle (on by default).
- For the real build, the glass-keys menu is a single `<canvas>`. Screen readers hear one label, and Tab can't reach each page. It needs real links underneath, with the canvas as decoration.
- About 21 MB of images. Mood board credits link to Wikimedia Commons; `her-*.jpg` in the games board look like her own photos. Check the repo's visibility before merging anything with her photos.
- Decision 0005 (feed homepage) is out of date now that the homepage direction changed; it needs a new decision record once she chooses.

### 2026-12-02 · second Mac

- Pulled the Nov 24 work (`web/` + `studio/` split, comments on Workers) onto `main`.
- Found work from a Nov 26–29 session on the second Mac: branch `docs/moodboard` with the "Light Through Glass" mood board (private artifact https://claude.ai/artifact/T7YuDpVo4ncXr2mCvdN5oK). Committed and pushed its leftovers to the same branch: `docs/moodboard-games/` (mood board for the tabletop-games homepage), `docs/prototype-frosted-cards/` (frosted glass homepage grid), `docs/prototype-glass-keys/` (glass piano-key side menu), and preview entries in `.claude/launch.json` for the mood board and glass keys (on that branch only).
- Moved `legacy-magazine/` (a leftover, empty `sanity init` project that duplicated `studio/`, never in git) to the Trash on the second Mac.
- Unfinished: decide whether `docs/moodboard` gets merged into `main` or stays a design branch.

### 2026-11-27 · second Mac

- legacynarrative.me now uses Cloudflare nameservers (`lina`, `glen`.ns.cloudflare.com). Registration stays with her at Namecheap; transfer to her own Cloudflare account at handoff, if at all. The old GitHub Pages site still loads through Cloudflare's proxy.
- No Email Routing: she uses no @legacynarrative.me address. The old Namecheap `MX` and SPF `TXT` records were deleted in Cloudflare on 2026-12-02; DNS now holds only the GitHub Pages `A` records and `www` CNAME for the old site.
- Next for the domain: on launch day, attach it to the Worker as a custom domain.

### 2026-11-25 · second Mac

- Started this log.
- Read her design doc ("legacy website design", Google Doc shared with her). Direction: a glass wall lit from behind. Glass-block homepage grid that clears on hover, mint/teal palette, a vertical piano-keyboard menu with handwritten labels that plays notes. Pages: articles, photos, videos/interviews, about, contact. References, sampled colors, build notes and open questions are in the Notion brief under "References and ideas" and "Still open".
- This replaces the planned feed homepage (decision 0005): wait for her answers before building it.

### 2026-11-24 · main device

Before this log existed; the Notion session notes have the detail.

- Scaffolded the site, then split it into `web/` and `studio/`, connected Sanity, and built comments (Sanity drafts approved in the Studio, Turnstile, Cloudflare Workers endpoint).
- Decisions 0001–0009 cover the stack, languages, hosting, comments and video.
