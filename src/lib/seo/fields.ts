import type { GroupField } from 'payload'

const validateAbsoluteUrl = (value: unknown) => {
  if (!value || typeof value !== 'string' || value.trim() === '') return true
  try {
    const parsed = new URL(value)
    if (!parsed.protocol.startsWith('http')) {
      return 'Please enter a valid HTTP/HTTPS URL.'
    }
    return true
  } catch (_e) {
    return 'Please enter a valid absolute URL (e.g. https://example.com/canonical-page).'
  }
}

export function createSEOFields(): GroupField {
  return {
    name: 'seo',
    label: 'SEO Configuration',
    type: 'group',
    fields: [
      {
        name: 'metaTitle',
        label: 'SEO Title',
        type: 'text',
        maxLength: 60,
        admin: {
          description: 'Custom search engine title (50–60 chars recommended). Leave empty to use Page Title.',
          components: {
            Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
          },
        },
      },
      {
        name: 'metaDescription',
        label: 'Search Description',
        type: 'textarea',
        maxLength: 160,
        admin: {
          description: 'Custom search snippet description (150–160 chars recommended). Leave empty for global fallback.',
          components: {
            Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
          },
        },
      },
      {
        name: 'socialSharing',
        label: 'Social Sharing Override',
        type: 'group',
        admin: {
          description: 'Custom social preview assets for Facebook, LinkedIn, X, and messaging apps.',
        },
        fields: [
          {
            name: 'image',
            label: 'Social Preview Image',
            type: 'upload',
            relationTo: 'media',
            admin: {
              description: 'Custom sharing image (1200x630px recommended). Falls back to site default image if empty.',
            },
          },
          {
            name: 'title',
            label: 'Social Title',
            type: 'text',
            maxLength: 95,
            admin: {
              description: 'Custom title for social cards. Falls back to SEO Title if empty.',
              components: {
                Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
              },
            },
          },
          {
            name: 'description',
            label: 'Social Description',
            type: 'textarea',
            maxLength: 200,
            admin: {
              description: 'Custom description for social cards. Falls back to Search Description if empty.',
              components: {
                Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
              },
            },
          },
        ],
      },
      {
        name: 'searchVisibility',
        label: 'Search Engine Visibility',
        type: 'group',
        admin: {
          description: 'Control search engine indexing behavior for this specific page.',
        },
        fields: [
          {
            name: 'indexing',
            label: 'Search Indexing Directive',
            type: 'select',
            defaultValue: 'inherit',
            options: [
              { label: 'Inherit Global Site Policy', value: 'inherit' },
              { label: 'Force Index Page (index)', value: 'index' },
              { label: 'Hide Page from Search (noindex)', value: 'noindex' },
            ],
          },
        ],
      },
      {
        name: 'advanced',
        label: 'Advanced Settings',
        type: 'group',
        admin: {
          description: 'Advanced SEO overrides.',
        },
        fields: [
          {
            name: 'canonicalOverride',
            label: 'Canonical URL Override',
            type: 'text',
            validate: validateAbsoluteUrl,
            admin: {
              description: 'Specify ONLY if this page should point to a different canonical URL.',
            },
          },
        ],
      },
    ],
  }
}
