export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    {
      name: 'title',
      title: 'Page Title',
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
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          name: 'heroBlock',
          fields: [{name: 'text', type: 'text'}],
        },
        {
          type: 'object',
          name: 'featuresBlock',
          fields: [
            {
              name: 'items',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'benefit'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'testimonialsBlock',
          fields: [
            {
              name: 'testimonials',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'testimonial'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'servicesBlock',
          fields: [
            {
              name: 'services',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'service'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'projectsBlock',
          fields: [
            {
              name: 'projects',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'project'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'processBlock',
          fields: [
            {
              name: 'steps',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'processStep'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'faqBlock',
          fields: [
            {
              name: 'faqs',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'faq'}]}],
            },
          ],
        },
        {
          type: 'object',
          name: 'ctaBlock',
          fields: [
            {name: 'text', type: 'text'},
            {name: 'buttonText', type: 'string'},
            {name: 'buttonLink', type: 'url'},
          ],
        },
        {
          type: 'object',
          name: 'textBlock',
          fields: [
            {
              name: 'content',
              type: 'array',
              of: [{type: 'block'}],
            },
          ],
        },
      ],
      description: 'Build your page by adding and arranging sections.',
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
      group: 'seo',
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
}
