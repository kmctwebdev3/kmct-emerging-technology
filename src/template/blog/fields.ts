import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { blogDefaults } from './defaults'

export const blogFields: GroupField = {
  name: 'blog',
  type: 'group',
  label: 'Blog Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'blog',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: blogDefaults.hero?.title,
      descriptionPlaceholder: blogDefaults.hero?.description,
      imageAltPlaceholder: blogDefaults.hero?.imageAlt,
    }),
    {
      name: 'grid',
      type: 'group',
      label: 'Blog Grid & Heading Settings',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'grid',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Blog Grid Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Section Eyebrow',
          admin: {
            placeholder: 'Leave blank for dynamic count: e.g. THE LATEST / 12 ARTICLES',
            description: 'Custom eyebrow text above the heading. Leave empty to automatically display dynamic article count.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Grid Heading Title',
          admin: {
            placeholder: blogDefaults.grid?.title || 'Latest Insights',
          },
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call to Action Banner',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'cta',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show CTA Banner',
        },
        { name: 'title', type: 'text', label: 'Title' },
        { name: 'description', type: 'textarea', label: 'Description' },
        { name: 'buttonLabel', type: 'text', label: 'Button Label' },
        { name: 'buttonLink', type: 'text', label: 'Button Link' },
      ],
    },
  ],
}
