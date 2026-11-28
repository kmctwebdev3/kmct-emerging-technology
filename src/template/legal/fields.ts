import type { GroupField } from 'payload'
import { createActiveSectionField } from '../shared/fields'

export const legalFields: GroupField = {
  name: 'legal',
  type: 'group',
  label: 'Legal Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'legal',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    {
      name: 'legalContent',
      type: 'group',
      label: 'Legal Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'legalContent',
        hideGutter: false,
      },
      fields: [
        { name: 'title', type: 'text', label: 'Title' },
        { name: 'lastUpdated', type: 'date', label: 'Last Updated Date' },
        { name: 'content', type: 'richText', label: 'Content' }
      ]
    }
  ]
};
