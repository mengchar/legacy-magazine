import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'

/**
 * A reader's comment on one language version of an article.
 *
 * The website creates comments as drafts. Drafts are private, so nothing a
 * reader sends is public until she approves it: Publish approves, Delete
 * rejects. The site shows published comments after its next build.
 */
export const comment = defineType({
  name: 'comment',
  title: 'Comment',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'article',
      type: 'reference',
      to: [{type: 'article'}],
      // Weak, so an article can still be deleted when it has comments.
      weak: true,
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'As the reader typed it.',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'message',
      title: 'Comment',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required().max(2000),
    }),
    defineField({
      name: 'submittedAt',
      title: 'Sent',
      type: 'datetime',
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'submittedAtDesc',
      by: [{field: 'submittedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {name: 'name', message: 'message', article: 'article.title', language: 'article.language'},
    prepare: ({name, message, article, language}) => ({
      title: name,
      subtitle: [language?.toUpperCase(), article].filter(Boolean).join(' · '),
      description: message,
    }),
  },
})
