export default {
  name: 'seo',
  title: 'SEO & Metadata',
  type: 'object',
  options: {
    collapsible: true,
    collapsed: true,
  },
  fields: [
    {
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Title displayed in search results (50–60 characters recommended).',
      validation: (Rule) => Rule.max(60).warning('Longer titles may be truncated.'),
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      description: 'Short summary for search results (150–160 characters recommended).',
      rows: 2,
      validation: (Rule) =>
        Rule.max(160).warning('Descriptions longer than 160 characters may be truncated.'),
    },
    {
      name: 'metaKeywords',
      title: 'Internal Tags (not used by Google)',
      type: 'array',
      of: [{type: 'string'}],
      description:
        'Optional internal tagging only — meta keywords are ignored by modern search engines.',
      options: {layout: 'tags'},
    },
    {
      name: 'ogTitle',
      title: 'Open Graph Title',
      type: 'string',
      description: 'Title for social sharing (if different from meta title).',
    },
    {
      name: 'ogDescription',
      title: 'Open Graph Description',
      type: 'text',
      description: 'Description for social sharing (if different from meta description).',
      rows: 2,
    },
    {
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'imageWithAlt',
      description:
        "Recommended size: 1200×630px. If left empty, falls back to the page's main image.",
    },
    {
      name: 'twitterCard',
      title: 'Twitter Card Type',
      type: 'string',
      options: {
        list: [
          {title: 'Summary', value: 'summary'},
          {title: 'Summary Large Image', value: 'summary_large_image'},
        ],
      },
      initialValue: 'summary_large_image',
    },
    {
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'If this page has duplicates, set the canonical URL.',
    },
  ],
}
