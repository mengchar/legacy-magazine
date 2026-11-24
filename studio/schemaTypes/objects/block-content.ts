import {defineArrayMember, defineType} from 'sanity'

/**
 * The article body. Text styles are named for what they mean, not how they
 * look: "Interview question" stays correct whatever the design becomes.
 * For interviews, write each question in the "Interview question" style and
 * the answer as normal text below it.
 */
export const blockContent = defineType({
  name: 'blockContent',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Section heading', value: 'h2'},
        {title: 'Interview question', value: 'question'},
      ],
      lists: [
        {title: 'Bullets', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              {
                name: 'href',
                type: 'url',
                title: 'Address',
                validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto']}),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({type: 'figure'}),
    defineArrayMember({type: 'video'}),
    defineArrayMember({type: 'pullquote'}),
  ],
})
