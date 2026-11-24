import {defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'

const VIDEO_URL = /^https:\/\/(www\.)?(youtube\.com\/(watch\?v=|shorts\/|embed\/)|youtu\.be\/|vimeo\.com\/(video\/)?\d)/

/**
 * A YouTube or Vimeo video. Only the link is stored: video files are never
 * uploaded to Sanity, because streaming them from here gets expensive fast
 * (see docs/decisions/0007-video.md).
 */
export const video = defineType({
  name: 'video',
  type: 'object',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'url',
      title: 'YouTube or Vimeo link',
      description: 'Paste the address of the video page, e.g. https://www.youtube.com/watch?v=… or https://vimeo.com/…',
      type: 'url',
      validation: (rule) =>
        rule.required().custom((url) =>
          !url || VIDEO_URL.test(url) ? true : 'Use a YouTube or Vimeo link',
        ),
    }),
    defineField({
      name: 'title',
      description: 'What the video is, read aloud by screen readers on the play button.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'url'},
    prepare: ({title, subtitle}) => ({title: title ?? 'Video', subtitle}),
  },
})
