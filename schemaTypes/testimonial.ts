// @ts-nocheck

export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    {
      name: 'name',
      title: 'Client Name',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'suburb',
      title: 'Suburb',
      type: 'string',
      group: 'content',
    },
    {
      name: 'quote',
      title: 'Quote',
      type: 'text',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      group: 'content',
      validation: (Rule) => Rule.required().min(1).max(5),
    },
    {
      name: 'avatar',
      title: 'Avatar',
      type: 'imageWithAlt',
      group: 'content',
    },
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      group: 'content',
      description: 'Optional — helps signal freshness to visitors.',
    },
    {
      name: 'relatedProject',
      title: 'Related Project (optional)',
      type: 'reference',
      to: [{type: 'project'}],
      group: 'content',
      description: 'Link this testimonial to the project it refers to, if applicable.',
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
      group: 'seo',
      description: 'Optional: Override default SEO for this testimonial page.',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'suburb',
      media: 'avatar',
    },
  },
}
