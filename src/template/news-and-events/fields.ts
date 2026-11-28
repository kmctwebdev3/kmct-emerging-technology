import type { Field } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { newsAndEventsDefaults } from './defaults'

export const newsAndEventsFields: Field[] = [
  createActiveSectionField(),
  createHeroFields({
    titlePlaceholder: newsAndEventsDefaults.hero?.title,
    descriptionPlaceholder: newsAndEventsDefaults.hero?.description,
    imageAltPlaceholder: newsAndEventsDefaults.hero?.imageAlt,
  }),
  {
    name: 'grid',
    type: 'group',
    label: 'News & Events Grid Settings',
    admin: {
      condition: (_, siblingData) => siblingData?.activeSection === 'grid',
      hideGutter: false,
    },
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Show Grid Section',
        defaultValue: true,
      },
      {
        name: 'eyebrow',
        type: 'text',
        label: 'Section Eyebrow',
        admin: {
          placeholder: 'Leave blank for dynamic count: e.g. THE LATEST / 06 STORIES',
          description: 'Custom eyebrow text above the heading. Leave empty to automatically display dynamic stories count.',
        },
      },
      {
        name: 'title',
        type: 'text',
        label: 'Grid Heading Title',
        admin: {
          placeholder: newsAndEventsDefaults.grid?.title || 'Essence Culture',
        },
      },
    ],
  },
]
