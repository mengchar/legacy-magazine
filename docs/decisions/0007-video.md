# 0007: Videos on YouTube or Vimeo, loaded on play

Date: 2026-11-24 · Status: Accepted

## Decision
Videos are uploaded to YouTube or Vimeo and placed in articles with a video block (provider + video ID + title + caption). The page shows a lightweight placeholder; the real player loads only when the reader presses play.

## Options considered
- **Upload video files to Sanity:** simple for her, but large files and streaming bandwidth go past the free tier quickly, and Sanity doesn't adapt quality to the reader's connection.
- **Mux (video service, with a Sanity plugin):** excellent playback, but paid beyond a small free allowance.
- **YouTube or Vimeo embeds:** free, stream well on any connection, and the videos also reach people on those platforms.

## Why
Free and reliable. Loading the player on click keeps article pages fast (an article can hold several videos) and means nobody is tracked by YouTube or Vimeo unless they watch. YouTube uses its privacy-enhanced domain; Vimeo gets `dnt=1`.

## Trade-offs
YouTube shows its own branding and suggested videos at the end (`rel=0` limits them to her channel). If that ever matters, Vimeo or Mux can replace it in one component (`src/components/VideoEmbed.astro`).
