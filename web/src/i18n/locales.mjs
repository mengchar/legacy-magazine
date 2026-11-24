// Single source of truth for the site's languages. Plain JS so that
// astro.config.mjs can import it too.
//
// `code` is the URL prefix (/zh/, /pt-br/). `htmlLang` is the BCP 47 tag used
// for <html lang>, hreflang and date formatting; it's more specific than the
// URL so browsers and search engines pick the right script and region.
//
// To add or change a language, edit this list and add its strings to
// src/i18n/ui.ts (the type checker flags anything missing).
//
// TO CONFIRM with the client: Simplified Chinese (zh-Hans, mainland
// China/Singapore) is assumed. Traditional (zh-Hant, Taiwan/Hong Kong) would
// change htmlLang, the font stack in tokens.css, and every Chinese string.

// `const` keeps the codes as literal types, so TypeScript knows the exact set
// of languages and can flag missing strings.
export const locales = /** @type {const} */ ([
  { code: 'en', htmlLang: 'en', label: 'English', dir: 'ltr' },
  { code: 'zh', htmlLang: 'zh-Hans', label: '中文', dir: 'ltr' },
  { code: 'pt-br', htmlLang: 'pt-BR', label: 'Português', dir: 'ltr' },
]);

export const defaultLocale = 'en';

export const localeCodes = locales.map((l) => l.code);
