// @ts-nocheck

export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'settings',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'suburb',
      title: 'Suburb',
      type: 'string',
      group: 'content',
      description:
        'Where the project took place (e.g. "Subiaco"). Powers local SEO and location filtering.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'beforeImage',
      title: 'Before Image',
      type: 'imageWithAlt',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'afterImage',
      title: 'After Image',
      type: 'imageWithAlt',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'beforeDescription',
      title: 'Before Description',
      type: 'text',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'afterDescription',
      title: 'After Description',
      type: 'text',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'gallery',
      title: 'Additional Images',
      type: 'array',
      group: 'content',
      of: [{type: 'imageWithAlt'}],
      description: 'Optional: add more images of the project.',
    },
    {
      name: 'body',
      title: 'Full Project Story (Rich Text)',
      type: 'array',
      group: 'content',
      of: [{type: 'block'}, {type: 'image'}],
      description: 'Optional detailed write-up.',
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
      group: 'seo',
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      group: 'settings',
      initialValue: false,
    },
    {
      name: 'completedDate',
      title: 'Completion Date',
      type: 'date',
      group: 'settings',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'suburb',
      media: 'afterImage',
    },
  },
}
