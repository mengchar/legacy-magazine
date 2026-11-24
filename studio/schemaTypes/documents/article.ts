import {defineField, defineType, type SlugValidationContext} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {languages} from '../../languages'

/**
 * A story: feature, interview or photo story. One document per language;
 * the translation plugin links the versions together.
 */
export const article = defineType({
  name: 'article',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'story', title: 'Story', default: true},
    {name: 'details', title: 'Details'},
  ],
  fields: [
    // Set by the translation plugin; not edited by hand.
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'kind',
      title: 'Type of story',
      type: 'string',
      group: 'story',
      initialValue: 'article',
      options: {
        list: [
          {title: 'Feature', value: 'article'},
          {title: 'Interview', value: 'interview'},
          {title: 'Photo story', value: 'photo-story'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      group: 'story',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dek',
      title: 'Standfirst',
      description: 'One or two sentences under the headline. Also used as the description in search results.',
      type: 'text',
      rows: 3,
      group: 'story',
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: 'coverImage',
      type: 'figure',
      group: 'story',
      description: 'Shown on the home page and at the top of features and interviews.',
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      group: 'story',
    }),
    defineField({
      name: 'slug',
      description: 'The end of the web address. Generate it from the title, then shorten if needed.',
      type: 'slug',
      group: 'details',
      options: {source: 'title', maxLength: 96, isUnique: isUniqueInLanguage},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      type: 'string',
      group: 'details',
      initialValue: 'Legacy Magazine',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'date',
      group: 'details',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'collection',
      description: 'Optional theme or series this story belongs to.',
      type: 'string',
      group: 'details',
    }),
  ],
  orderings: [
    {
      title: 'Publication date, newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', language: 'language', kind: 'kind', media: 'coverImage'},
    prepare({title, language, kind, media}) {
      const lang = languages.find((l) => l.id === language)?.id.toUpperCase() ?? 'No language'
      const kinds: Record<string, string> = {article: 'Feature', interview: 'Interview', 'photo-story': 'Photo story'}
      return {title, subtitle: `${lang} · ${kinds[kind] ?? ''}`, media}
    },
  },
})

/**
 * Slugs only need to be unique within a language, so a story can share its
 * slug with its own translations.
 */
async function isUniqueInLanguage(slug: string, context: SlugValidationContext) {
  const {document, getClient} = context
  const client = getClient({apiVersion: '2026-11-24'})
  const id = document?._id.replace(/^drafts\./, '')
  return client.fetch<boolean>(
    `!defined(*[_type == "article" && slug.current == $slug && language == $language && !(_id in [$draft, $published])][0]._id)`,
    {slug, language: document?.language ?? null, draft: `drafts.${id}`, published: id},
  )
}
