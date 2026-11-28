import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { downloadsDefaults } from './defaults'

export const downloadsFields: GroupField = {
  name: 'downloads',
  type: 'group',
  label: 'Downloads Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'downloads',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: downloadsDefaults.hero?.title,
      descriptionPlaceholder: downloadsDefaults.hero?.description,
      imageAltPlaceholder: downloadsDefaults.hero?.imageAlt,
    }),
    {
      name: 'header',
      type: 'group',
      label: 'Downloads Listing Header Settings',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'header',
        hideGutter: false,
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Header Badge / Eyebrow',
          admin: {
            placeholder: downloadsDefaults.header?.eyebrow,
            description: 'Custom eyebrow badge above the heading (e.g. OFFICIAL RESOURCES & CIRCULARS).',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Main Heading Title',
          admin: {
            placeholder: downloadsDefaults.header?.title,
            description: 'Main heading title displayed above the downloads list.',
          },
        },
        {
          name: 'allLabel',
          type: 'text',
          label: 'All Documents Filter Tab Label',
          admin: {
            placeholder: downloadsDefaults.header?.allLabel || 'All Documents',
            description: 'Label for the first category filter tab (defaults to "All Documents").',
          },
        },
        {
          name: 'searchPlaceholder',
          type: 'text',
          label: 'Search Input Placeholder',
          admin: {
            placeholder: downloadsDefaults.header?.searchPlaceholder || 'Search documents...',
            description: 'Placeholder text inside the search bar.',
          },
        },
      ],
    },
  ],
}
