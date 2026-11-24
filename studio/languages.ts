/**
 * The magazine's languages. `id` is stored on every article and matches the
 * website's URL prefix (/en/, /zh/, /pt-br/).
 *
 * KEEP IN SYNC with web/src/i18n/locales.mjs. Adding a language means editing
 * both files (the website also needs its interface strings in ui.ts).
 */
export const languages = [
  {id: 'en', title: 'English'},
  {id: 'zh', title: '中文 (Simplified Chinese)'},
  {id: 'pt-br', title: 'Português (Brazil)'},
]

/** New articles start in this language; the others are added as translations. */
export const baseLanguage = 'en'
