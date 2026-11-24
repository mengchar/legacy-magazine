/**
 * Placeholder stories for building and testing layouts before the CMS is
 * connected. Delete this file once Sanity is wired up in content.ts.
 *
 * Covers the cases the templates must handle: all three story types, a story
 * with a translation, and stories that exist in only one language.
 */
import type { Article } from './content';

export const sampleArticles: Article[] = [
  {
    id: 'sample-1-en',
    translationKey: 'sample-1',
    lang: 'en',
    slug: 'the-quiet-hour',
    kind: 'article',
    title: 'The quiet hour',
    dek: 'A placeholder feature to test the lead story layout, long headlines and reading width.',
    author: 'Kathleen',
    publishedAt: '2026-11-20',
    cover: { alt: 'Placeholder cover image' },
    body: [
      { type: 'paragraph', text: 'This is sample text. It stands in for a real feature so the typography, spacing and line length can be judged before any articles exist.' },
      { type: 'paragraph', text: 'A magazine page lives or dies on its reading rhythm: the measure, the leading, the space between paragraphs, and how headings and quotes break the column.' },
      { type: 'pullquote', text: 'Pull quotes break up long reads and give skimmers a reason to stop.', cite: 'Sample' },
      { type: 'heading', text: 'A section heading' },
      { type: 'paragraph', text: 'More sample text follows the heading, to check the spacing above and below it.' },
      { type: 'image', alt: 'Placeholder photograph', caption: 'Captions are translated along with the text.' },
      { type: 'paragraph', text: 'The final paragraph closes the piece.' },
    ],
  },
  {
    id: 'sample-1-zh',
    translationKey: 'sample-1',
    lang: 'zh',
    slug: 'the-quiet-hour', // Chinese pages reuse the English slug: readable URLs
    kind: 'article',
    title: '安静的时刻',
    dek: '这是一篇示例专题，用来测试头条版式、标题长度和阅读宽度。',
    author: 'Kathleen',
    publishedAt: '2026-11-20',
    cover: { alt: '示例封面图片' },
    body: [
      { type: 'paragraph', text: '这是示例文字，用来代替真实文章，以便在内容完成之前判断字体、间距和行宽。' },
      { type: 'paragraph', text: '中文排版需要比英文更大的行距，字号和段落间距也要单独调整。' },
      { type: 'pullquote', text: '引语可以打破长文的节奏，让快速浏览的读者停下来。', cite: '示例' },
      { type: 'heading', text: '小标题' },
      { type: 'paragraph', text: '小标题后面的文字，用来检查标题上下的间距。' },
    ],
  },
  {
    id: 'sample-1-pt-br',
    translationKey: 'sample-1',
    lang: 'pt-br',
    slug: 'a-hora-quieta',
    kind: 'article',
    title: 'A hora quieta',
    dek: 'Uma reportagem de exemplo para testar o destaque da página inicial, títulos longos e a largura de leitura.',
    author: 'Kathleen',
    publishedAt: '2026-11-20',
    cover: { alt: 'Imagem de capa provisória' },
    body: [
      { type: 'paragraph', text: 'Este é um texto de exemplo. Ele substitui uma reportagem real para avaliar a tipografia, o espaçamento e o comprimento das linhas.' },
      { type: 'paragraph', text: 'Traduções para o português costumam ser mais longas que o original em inglês: o layout precisa aguentar isso sem quebrar.' },
      { type: 'pullquote', text: 'Citações em destaque dão ritmo às leituras longas.', cite: 'Exemplo' },
    ],
  },
  {
    id: 'sample-2-en',
    translationKey: 'sample-2',
    lang: 'en',
    slug: 'in-conversation',
    kind: 'interview',
    title: 'In conversation: a sample interview',
    dek: 'Testing the question-and-answer format. This one has no Chinese version, so the Chinese feed shows it in English.',
    author: 'Kathleen',
    publishedAt: '2026-11-10',
    cover: { alt: 'Placeholder portrait' },
    body: [
      { type: 'paragraph', text: 'An introduction sets the scene before the conversation starts.' },
      { type: 'question', text: 'How did you get started?' },
      { type: 'answer', text: 'This is a sample answer. Interviews need a clear visual difference between who is asking and who is answering.' },
      { type: 'question', text: 'What are you working on now?' },
      { type: 'answer', text: 'Another sample answer, a little longer, to see how answers of different lengths sit together on the page.' },
    ],
  },
  {
    id: 'sample-2-pt-br',
    translationKey: 'sample-2',
    lang: 'pt-br',
    slug: 'em-conversa',
    kind: 'interview',
    title: 'Em conversa: uma entrevista de exemplo',
    dek: 'Testando o formato de perguntas e respostas.',
    author: 'Kathleen',
    publishedAt: '2026-11-10',
    cover: { alt: 'Retrato provisório' },
    body: [
      { type: 'paragraph', text: 'Uma introdução apresenta o contexto antes da conversa começar.' },
      { type: 'question', text: 'Como você começou?' },
      { type: 'answer', text: 'Esta é uma resposta de exemplo. Entrevistas precisam de uma diferença visual clara entre quem pergunta e quem responde.' },
    ],
  },
  {
    id: 'sample-3-en',
    translationKey: 'sample-3',
    lang: 'en',
    slug: 'a-day-in-pictures',
    kind: 'photo-story',
    title: 'A day in pictures',
    dek: 'A placeholder photo story, where images lead and text follows.',
    author: 'Kathleen',
    publishedAt: '2026-10-28',
    cover: { alt: 'Placeholder landscape' },
    body: [
      { type: 'image', alt: 'Placeholder photograph one', caption: 'Morning.' },
      { type: 'image', alt: 'Placeholder photograph two', caption: 'Afternoon.' },
      // Big Buck Bunny (Blender Foundation, CC BY 3.0): a stand-in to test the player.
      { type: 'video', provider: 'youtube', id: 'aqz-KE-bpKQ', title: 'Sample video', caption: 'Videos sit between photos, full width.' },
      { type: 'paragraph', text: 'Photo stories keep text short and let the images carry the piece.' },
    ],
  },
];
