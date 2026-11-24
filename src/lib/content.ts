/**
 * The content layer. Pages only talk to these functions, never to a data
 * source directly, so swapping the sample data for Sanity touches this file
 * and nothing else.
 *
 * Model: one document per language. Translations of the same story share a
 * `translationKey`; that's how the language switcher finds them.
 */
import { defaultLocale } from '../i18n/locales.mjs';
import type { Lang } from '../i18n/ui';
import { sampleArticles } from './sample-content';

export type ArticleKind = 'article' | 'interview' | 'photo-story';

/** Body blocks. Mirrors the shape Sanity's rich text will be mapped into. */
export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'pullquote'; text: string; cite?: string }
  | { type: 'question'; text: string } // interview: the interviewer
  | { type: 'answer'; text: string } // interview: the guest
  | { type: 'image'; alt: string; caption?: string; src?: string }
  /** Hosted on YouTube or Vimeo, not in the CMS: free, and streams well everywhere. */
  | { type: 'video'; provider: 'youtube' | 'vimeo'; id?: string; title: string; caption?: string };

export interface Article {
  id: string;
  translationKey: string;
  lang: Lang;
  slug: string;
  kind: ArticleKind;
  title: string;
  dek: string; // the standfirst under the headline
  author: string;
  publishedAt: string; // ISO date
  cover?: { alt: string; src?: string };
  /** Optional theme or issue, so collections can be added later. */
  collection?: string;
  body: Block[];
}

/** A feed entry: either a native article or the original of an untranslated one. */
export interface FeedItem {
  article: Article;
  /** True when shown in another language because no translation exists yet. */
  isFallback: boolean;
}

async function allArticles(): Promise<Article[]> {
  // TODO(sanity): replace with a GROQ query once the Sanity project exists.
  return sampleArticles;
}

const newestFirst = (a: Article, b: Article) => b.publishedAt.localeCompare(a.publishedAt);

/**
 * Stories for one language's home page, newest first. Stories not yet
 * translated into `lang` appear in their original language, flagged, so the
 * feed is never missing pieces.
 */
export async function getFeed(lang: Lang): Promise<FeedItem[]> {
  const articles = await allArticles();
  const byKey = new Map<string, Article[]>();
  for (const a of articles) {
    byKey.set(a.translationKey, [...(byKey.get(a.translationKey) ?? []), a]);
  }

  const items: FeedItem[] = [];
  for (const versions of byKey.values()) {
    const native = versions.find((v) => v.lang === lang);
    if (native) {
      items.push({ article: native, isFallback: false });
      continue;
    }
    const original =
      versions.find((v) => v.lang === defaultLocale) ?? [...versions].sort(newestFirst).at(-1)!;
    items.push({ article: original, isFallback: true });
  }
  return items.sort((a, b) => newestFirst(a.article, b.article));
}

export async function getArticles(): Promise<Article[]> {
  return allArticles();
}

/** Every language version of a story, including the one passed in. */
export async function getTranslations(article: Article): Promise<Article[]> {
  const articles = await allArticles();
  return articles.filter((a) => a.translationKey === article.translationKey);
}

export function articlePath(article: Pick<Article, 'lang' | 'slug'>): string {
  return `/${article.lang}/articles/${article.slug}/`;
}
