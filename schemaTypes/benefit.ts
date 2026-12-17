export default {
  name: 'benefit',
  title: 'Benefit',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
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
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'icon',
      title: 'Icon (optional)',
      type: 'image',
      group: 'content',
      options: {hotspot: true},
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'content',
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
      group: 'seo',
      description: 'Optional: Override default SEO for this benefit page.',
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
      media: 'icon',
    },
  },
}
