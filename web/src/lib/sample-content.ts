/**
 * Placeholder stories for layout work while the Sanity dataset is empty.
 * Only used when PUBLIC_USE_SAMPLE_CONTENT=true (see content.ts); never
 * shipped. Bodies are Portable Text, the same shape Sanity returns.
 *
 * Covers the cases the templates must handle: all three story types, a story
 * in all three languages, one missing a language, and one in English only.
 */
import type { PortableTextBlock } from '@portabletext/types';
import type { Article } from './content';

let n = 0;
const key = () => `k${++n}`;

const block = (text: string, style = 'normal'): PortableTextBlock => ({
  _type: 'block',
  _key: key(),
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
});
const p = (text: string) => block(text);
const h2 = (text: string) => block(text, 'h2');
const q = (text: string) => block(text, 'question');
const quote = (text: string, attribution?: string) =>
  ({ _type: 'pullquote', _key: key(), text, attribution }) as unknown as PortableTextBlock;
const img = (alt: string, caption?: string) =>
  ({ _type: 'figure', _key: key(), alt, caption }) as unknown as PortableTextBlock;
const video = (url: string, title: string, caption?: string) =>
  ({ _type: 'video', _key: key(), url, title, caption }) as unknown as PortableTextBlock;

export const sampleArticles: Article[] = [
  {
    id: 'sample-1-en',
    translationKey: 'sample-1',
    lang: 'en',
    slug: 'the-quiet-hour',
    kind: 'article',
    title: 'The quiet hour',
    dek: 'A placeholder feature to test the lead story layout, long headlines and reading width.',
    author: 'Legacy Magazine',
    publishedAt: '2026-11-20',
    cover: { alt: 'Placeholder cover image' },
    body: [
      p('This is sample text. It stands in for a real feature so the typography, spacing and line length can be judged before any articles exist.'),
      p('A magazine page lives or dies on its reading rhythm: the measure, the leading, the space between paragraphs, and how headings and quotes break the column.'),
      quote('Pull quotes break up long reads and give skimmers a reason to stop.', 'Sample'),
      h2('A section heading'),
      p('More sample text follows the heading, to check the spacing above and below it.'),
      img('Placeholder photograph', 'Captions are translated along with the text.'),
      p('The final paragraph closes the piece.'),
    ],
    comments: [
      { id: 'c1', name: 'Ana', message: 'A sample comment, to check how approved comments look.', submittedAt: '2026-11-21T10:00:00Z' },
      { id: 'c2', name: 'Wei', message: 'A second, longer sample comment.\nIt has a line break, which should be kept.', submittedAt: '2026-11-22T15:30:00Z' },
    ],
  },
  {
    id: 'sample-1-zh',
    translationKey: 'sample-1',
    lang: 'zh',
    slug: 'the-quiet-hour',
    kind: 'article',
    title: '安静的时刻',
    dek: '这是一篇示例专题，用来测试头条版式、标题长度和阅读宽度。',
    author: 'Legacy Magazine',
    publishedAt: '2026-11-20',
    cover: { alt: '示例封面图片' },
    body: [
      p('这是示例文字，用来代替真实文章，以便在内容完成之前判断字体、间距和行宽。'),
      p('中文排版需要比英文更大的行距，字号和段落间距也要单独调整。'),
      quote('引语可以打破长文的节奏，让快速浏览的读者停下来。', '示例'),
      h2('小标题'),
      p('小标题后面的文字，用来检查标题上下的间距。'),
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
    author: 'Legacy Magazine',
    publishedAt: '2026-11-20',
    cover: { alt: 'Imagem de capa provisória' },
    body: [
      p('Este é um texto de exemplo. Ele substitui uma reportagem real para avaliar a tipografia, o espaçamento e o comprimento das linhas.'),
      p('Traduções para o português costumam ser mais longas que o original em inglês: o layout precisa aguentar isso sem quebrar.'),
      quote('Citações em destaque dão ritmo às leituras longas.', 'Exemplo'),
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
    author: 'Legacy Magazine',
    publishedAt: '2026-11-10',
    cover: { alt: 'Placeholder portrait' },
    body: [
      p('An introduction sets the scene before the conversation starts.'),
      q('How did you get started?'),
      p('This is a sample answer. Interviews need a clear visual difference between who is asking and who is answering.'),
      q('What are you working on now?'),
      p('Another sample answer, a little longer, to see how answers of different lengths sit together on the page.'),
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
    author: 'Legacy Magazine',
    publishedAt: '2026-11-10',
    cover: { alt: 'Retrato provisório' },
    body: [
      p('Uma introdução apresenta o contexto antes da conversa começar.'),
      q('Como você começou?'),
      p('Esta é uma resposta de exemplo. Entrevistas precisam de uma diferença visual clara entre quem pergunta e quem responde.'),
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
    author: 'Legacy Magazine',
    publishedAt: '2026-10-28',
    cover: { alt: 'Placeholder landscape' },
    body: [
      img('Placeholder photograph one', 'Morning.'),
      img('Placeholder photograph two', 'Afternoon.'),
      // Big Buck Bunny (Blender Foundation, CC BY 3.0): a stand-in to test the player.
      video('https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'Sample video', 'Videos sit between photos, full width.'),
      p('Photo stories keep text short and let the images carry the piece.'),
    ],
  },
];
