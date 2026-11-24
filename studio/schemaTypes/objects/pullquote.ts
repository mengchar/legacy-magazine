import {defineField, defineType} from 'sanity'
import {BlockquoteIcon} from '@sanity/icons/Blockquote'

/** A short quote pulled out of the text and shown large. */
export const pullquote = defineType({
  name: 'pullquote',
  title: 'Pull quote',
  type: 'object',
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: 'text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: 'attribution',
      description: 'Who said it (optional).',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'text', subtitle: 'attribution'},
  },
})
