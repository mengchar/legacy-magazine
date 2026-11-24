// @ts-check
import { defineConfig } from 'astro/config';
import { defaultLocale, localeCodes } from './src/i18n/locales.mjs';

// https://astro.build/config
export default defineConfig({
  // Set to the real domain before launch: canonical and hreflang URLs use it.
  // site: 'https://example.com',
  i18n: {
    locales: localeCodes,
    defaultLocale,
    routing: {
      // Every language lives under its own prefix (/en/, /fr/), including the
      // default, so URLs are symmetric and adding a language changes no URLs.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
