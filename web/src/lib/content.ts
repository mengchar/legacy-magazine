/**
 * The content layer. Pages only talk to these functions, never to Sanity
 * directly, so the data source is swappable in this one file.
 *
 * Model: one Sanity document per language. Translations are linked by the
 * translation plugin's metadata record, whose ID becomes `translationKey`;
 * that's how the language switcher and hreflang tags find them.
 *
 * Set PUBLIC_USE_SAMPLE_CONTENT=true to build with placeholder stories instead
 * of Sanity (for layout work while the dataset is empty). Never on the host.
 */
import type { PortableTextBlock } from '@portabletext/types';
import type { SanityImageSource } from '@sanity/image-url';
import { defineQuery } from 'groq';
import { defaultLocale, localeCodes } from '../i18n/locales.mjs';
import type { Lang } from '../i18n/ui';
import { sanityClient } from './sanity';

export type ArticleKind = 'article' | 'interview' | 'photo-story';

/** An image with its alt text. `asset` is missing only in sample content. */
export interface ImageRef {
  asset?: SanityImageSource & { metadata?: { dimensions?: { aspectRatio?: number } } };
  crop?: unknown;
  hotspot?: unknown;
  alt?: string;
  caption?: string;
}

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
  cover?: ImageRef;
  /** Optional theme or series, so collections can be added later. */
  collection?: string;
  /** Portable Text: rendered by components/ArticleBody.astro. */
  body: PortableTextBlock[];
  /** Approved (published) comments, oldest first. */
  comments?: Comment[];
}

/** A reader's comment. Only published ones (approved in the Studio) arrive here. */
export interface Comment {
  id: string;
  name: string;
  message: string;
  submittedAt: string; // ISO datetime
}

/** A feed entry: either a native article or the original of an untranslated one. */
export interface FeedItem {
  article: Article;
  /** True when shown in another language because no translation exists yet. */
  isFallback: boolean;
}

const ARTICLES_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current) && language in $languages]
  | order(publishedAt desc) {
    "id": _id,
    "translationKey": coalesce(*[_type == "translation.metadata" && references(^._id)][0]._id, _id),
    "lang": language,
    "slug": slug.current,
    kind,
    title,
    dek,
    author,
    publishedAt,
    collection,
    "cover": coverImage{ ..., asset->{ _id, url, metadata { dimensions } } },
    "body": coalesce(body[]{
      ...,
      _type == "figure" => { ..., asset->{ _id, url, metadata { dimensions } } }
    }, []),
    "comments": *[_type == "comment" && article._ref == ^._id] | order(submittedAt asc) {
      "id": _id, name, message, submittedAt
    }
  }
`);

let cache: Promise<Article[]> | undefined;

/** Every published article in every language. Fetched once per build. */
async function allArticles(): Promise<Article[]> {
  cache ??= import.meta.env.PUBLIC_USE_SAMPLE_CONTENT === 'true'
    ? import('./sample-content').then((m) => m.sampleArticles)
    : sanityClient.fetch<Article[]>(ARTICLES_QUERY, { languages: localeCodes });
  return cache;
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
