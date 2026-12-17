export default {
  name: 'service',
  title: 'Service',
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
      name: 'image',
      title: 'Main Image',
      type: 'imageWithAlt',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Short Description',
      type: 'text',
      group: 'content',
      description: 'Brief summary for cards and listings.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'body',
      title: 'Full Description (Rich Text)',
      type: 'array',
      group: 'content',
      of: [
        {type: 'block'},
        {type: 'image'},
        {
          type: 'object',
          name: 'callout',
          fields: [{name: 'text', type: 'text'}],
        },
      ],
      description: 'Detailed service information with formatting, images, and callouts.',
    },
    {
      name: 'icon',
      title: 'Icon (optional)',
      type: 'image',
      group: 'content',
      description: 'Small icon for listing views (e.g., SVG or simple icon).',
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
      group: 'seo',
    },
    {
      name: 'featured',
      title: 'Featured Service',
      type: 'boolean',
      group: 'settings',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'settings',
      description: 'Lower numbers display first.',
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
}
