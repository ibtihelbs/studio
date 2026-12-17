export default {
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  options: {hotspot: true},
  fields: [
    {
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      description:
        'Describe the image for accessibility and SEO (e.g. "Paved backyard entertaining area in Subiaco").',
      validation: (Rule) =>
        Rule.required().warning('Alt text is important for accessibility and image SEO.'),
    },
  ],
}
