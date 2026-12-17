// @ts-nocheck

export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'sections', title: 'Section Headings'},
    {name: 'business', title: 'Business Info'},
    {name: 'contact', title: 'Contact'},
    {name: 'social', title: 'Social Media'},
    {name: 'globalSeo', title: 'Global SEO'},
  ],
  fields: [
    // --- HERO ---
    {
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      group: 'hero',
    },
    {
      name: 'heroSubtitle',
      title: 'Hero Subtitle (optional)',
      type: 'text',
      group: 'hero',
      rows: 2,
    },
    {
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      group: 'hero',
      rows: 3,
    },
    {
      name: 'heroImage',
      title: 'Hero Background Image',
      type: 'imageWithAlt',
      group: 'hero',
    },

    // --- SECTION HEADINGS ---
    {
      name: 'problemHeading',
      title: 'Problem Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'servicesHeading',
      title: 'Services Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'servicesIntro',
      title: 'Services Section Intro',
      type: 'text',
      group: 'sections',
      rows: 2,
    },
    {
      name: 'benefitsHeading',
      title: 'Benefits Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'testimonialsHeading',
      title: 'Testimonials Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'processHeading',
      title: 'Process Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'processIntro',
      title: 'Process Section Intro',
      type: 'text',
      group: 'sections',
      rows: 2,
    },
    {
      name: 'faqHeading',
      title: 'FAQ Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'ctaHeading',
      title: 'CTA Section Heading',
      type: 'string',
      group: 'sections',
    },

    // --- BUSINESS ---
    {
      name: 'businessName',
      title: 'Legal / Display Business Name',
      type: 'string',
      group: 'business',
      description: 'Used in LocalBusiness structured data.',
    },
    {
      name: 'businessDescription',
      title: 'Business Description',
      type: 'text',
      group: 'business',
      rows: 3,
      description: 'Used as the "description" field in structured data.',
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'imageWithAlt',
      group: 'business',
    },
    {
      name: 'priceRange',
      title: 'Price Range',
      type: 'string',
      group: 'business',
      description: 'e.g. "$$" — shown in some search results and used in structured data.',
    },
    {
      name: 'geo',
      title: 'Map Location',
      type: 'geopoint',
      group: 'business',
      description: 'Used for LocalBusiness geo coordinates and the map embed.',
    },
    {
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'array',
      group: 'business',
      of: [{type: 'string'}],
      description: 'One entry per line, schema.org format, e.g. "Mo-Sa 07:00-17:00".',
    },
    {
      name: 'serviceAreas',
      title: 'Service Areas (Suburbs)',
      type: 'array',
      group: 'business',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Powers the footer list and the "areaServed" structured data field.',
    },

    // --- CONTACT ---
    {
      name: 'contactPhone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
    },
    {
      name: 'contactEmail',
      title: 'Email Address',
      type: 'string',
      group: 'contact',
    },
    {
      name: 'address',
      title: 'Physical Address',
      type: 'text',
      group: 'contact',
    },
    {
      name: 'ctaIntro',
      title: 'CTA Section Intro',
      type: 'text',
      group: 'sections',
      rows: 2,
    },
    {
      name: 'contactHeading',
      title: 'Contact Section Heading',
      type: 'string',
      group: 'sections',
    },
    {
      name: 'contactIntro',
      title: 'Contact Section Intro',
      type: 'text',
      group: 'sections',
      rows: 2,
    },
    {
      name: 'footerTagline',
      title: 'Footer Tagline',
      type: 'string',
      group: 'sections',
    },
    // --- SOCIAL ---
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'social',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'TikTok', value: 'tiktok'},
                  {title: 'LinkedIn', value: 'linkedin'},
                  {title: 'Pinterest', value: 'pinterest'},
                ],
              },
            },
            {name: 'url', title: 'URL', type: 'url'},
          ],
        },
      ],
    },

    // --- GLOBAL SEO ---
    {
      name: 'seo',
      title: 'Default SEO Metadata',
      type: 'seo',
      group: 'globalSeo',
      description: 'These settings are used as fallback for pages that do not override them.',
    },
  ],
  preview: {
    select: {
      title: 'heroTitle',
    },
  },
}
