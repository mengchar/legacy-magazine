// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { defaultLocale, localeCodes } from './src/i18n/locales.mjs';

// https://astro.build/config
export default defineConfig({
  // Set to the real domain before launch: canonical and hreflang URLs use it.
  // site: 'https://example.com',

  // Every page is still built ahead of time (static). The adapter only runs
  // the few routes marked `prerender = false`: today, the comment form's
  // endpoint (src/pages/api/comments.ts), on Cloudflare Workers.
  adapter: cloudflare({
    // Images come from Sanity's CDN, not astro:assets, so no image binding.
    imageService: 'compile',
  }),

  // No sessions: nothing on the site needs them, and leaving them on makes
  // the adapter ask Cloudflare for a KV database.
  session: false,

  env: {
    schema: {
      // Turnstile (Cloudflare's spam check) on the comment form. Without a
      // site key the form isn't shown; without the secret the endpoint
      // refuses comments. Test keys for local work are in .env.example.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Sanity token with Editor rights, used only to create comment drafts.
      SANITY_WRITE_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  i18n: {
    locales: localeCodes,
    defaultLocale,
    routing: {
      // Every language lives under its own prefix (/en/, /zh/), including the
      // default, so URLs are symmetric and adding a language changes no URLs.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
