import { defaultLocale, locales } from './locales.mjs';

export type Lang = (typeof locales)[number]['code'];

/**
 * Interface strings (navigation, labels, notices). Article text does NOT go
 * here: it comes from the CMS, one document per language.
 *
 * English defines the keys. Every other language must provide all of them,
 * and every language in locales.mjs must be present: the type checker
 * (`npm run check`) fails otherwise.
 *
 * The Chinese and Portuguese strings are first drafts for the client to review.
 */
const en = {
  'site.name': 'Legacy Magazine',
  'site.tagline': 'Stories, pictures and conversations',
  'nav.home': 'Home',
  'nav.language': 'Language',
  'nav.skip': 'Skip to content',
  'feed.latest': 'Latest',
  'feed.emptyTitle': 'Coming soon',
  'feed.empty': 'Legacy Magazine is just getting started. The first stories are on their way.',
  'kind.article': 'Feature',
  'kind.interview': 'Interview',
  'kind.photo-story': 'Photo story',
  'video.play': 'Play video: {title}',
  'article.byline': 'By {author}',
  'article.back': 'All stories',
  'comments.title': 'Comments',
  'comments.none': 'No comments yet.',
  'comments.formTitle': 'Leave a comment',
  'comments.name': 'Name',
  'comments.message': 'Comment',
  'comments.moderated': 'Comments appear once they’ve been approved.',
  'comments.submit': 'Send comment',
  'comments.sent': 'Thank you. Your comment will appear once it’s approved.',
  'comments.error': 'Your comment couldn’t be sent. Please check it and try again.',
  'footer.rights': 'All rights reserved.',
  'notFound.title': 'Page not found',
  'notFound.body': 'This page doesn’t exist, or it has moved.',
};

export type UIKey = keyof typeof en;

const strings: Record<Lang, Record<UIKey, string>> = {
  en,
  zh: {
    'site.name': 'Legacy Magazine',
    'site.tagline': '故事、图片与对话',
    'nav.home': '首页',
    'nav.language': '语言',
    'nav.skip': '跳到正文',
    'feed.latest': '最新文章',
    'feed.emptyTitle': '即将上线',
    'feed.empty': 'Legacy Magazine 刚刚起步，第一批故事即将与你见面。',
    'kind.article': '专题',
    'kind.interview': '访谈',
    'kind.photo-story': '图片故事',
    'video.play': '播放视频：{title}',
    'article.byline': '文 / {author}',
    'article.back': '全部文章',
    'comments.title': '评论',
    'comments.none': '暂无评论。',
    'comments.formTitle': '发表评论',
    'comments.name': '名字',
    'comments.message': '评论',
    'comments.moderated': '评论经审核后显示。',
    'comments.submit': '提交评论',
    'comments.sent': '谢谢！你的评论审核通过后就会显示。',
    'comments.error': '评论未能发送，请检查后重试。',
    'footer.rights': '版权所有。',
    'notFound.title': '页面未找到',
    'notFound.body': '该页面不存在或已被移动。',
  },
  'pt-br': {
    'site.name': 'Legacy Magazine',
    'site.tagline': 'Histórias, imagens e conversas',
    'nav.home': 'Início',
    'nav.language': 'Idioma',
    'nav.skip': 'Pular para o conteúdo',
    'feed.latest': 'Mais recentes',
    'feed.emptyTitle': 'Em breve',
    'feed.empty': 'A Legacy Magazine está só começando. As primeiras histórias estão a caminho.',
    'kind.article': 'Reportagem',
    'kind.interview': 'Entrevista',
    'kind.photo-story': 'Ensaio fotográfico',
    'video.play': 'Assistir ao vídeo: {title}',
    'article.byline': 'Por {author}',
    'article.back': 'Todas as histórias',
    'comments.title': 'Comentários',
    'comments.none': 'Ainda não há comentários.',
    'comments.formTitle': 'Deixe um comentário',
    'comments.name': 'Nome',
    'comments.message': 'Comentário',
    'comments.moderated': 'Os comentários aparecem depois de aprovados.',
    'comments.submit': 'Enviar comentário',
    'comments.sent': 'Obrigado! Seu comentário vai aparecer depois de aprovado.',
    'comments.error': 'Não foi possível enviar seu comentário. Confira e tente de novo.',
    'footer.rights': 'Todos os direitos reservados.',
    'notFound.title': 'Página não encontrada',
    'notFound.body': 'Esta página não existe ou foi movida.',
  },
};

/** Looks up an interface string and fills in any {placeholders}. */
export function t(lang: Lang, key: UIKey, vars: Record<string, string> = {}): string {
  const template = strings[lang]?.[key] ?? strings[defaultLocale][key];
  return template.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? `{${name}}`);
}

export function getLocale(lang: string) {
  return locales.find((l) => l.code === lang) ?? locales.find((l) => l.code === defaultLocale)!;
}

export function isLang(value: string | undefined): value is Lang {
  return locales.some((l) => l.code === value);
}

/** The BCP 47 tag for <html lang>, hreflang and Intl (e.g. pt-br → pt-BR). */
export function htmlLang(lang: Lang): string {
  return getLocale(lang).htmlLang;
}

/** Dates are formatted by each language's own conventions (2026年11月20日). */
export function formatDate(lang: Lang, iso: string): string {
  // Publish dates are calendar dates, not moments: format in UTC so a reader's
  // time zone can't shift "2026-11-20" to the 19th.
  return new Intl.DateTimeFormat(htmlLang(lang), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
