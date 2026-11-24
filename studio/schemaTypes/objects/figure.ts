import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

/** A photo with its description for screen readers and an optional caption. */
export const figure = defineType({
  name: 'figure',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      description: 'Describe the image for people who can’t see it. Write it in this article’s language.',
      type: 'string',
      validation: (rule) =>
        rule.custom((alt, context) => {
          const hasImage = (context.parent as {asset?: unknown} | undefined)?.asset
          return !hasImage || alt ? true : 'Add alternative text for this image'
        }),
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'alt', media: 'asset'},
  },
})
