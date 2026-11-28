import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { facultyDefaults } from './defaults'

export const facultyFields: GroupField = {
  name: 'faculty',
  type: 'group',
  label: 'Faculty Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'faculty',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: facultyDefaults.hero?.title,
      descriptionPlaceholder: facultyDefaults.hero?.description,
      imageAltPlaceholder: facultyDefaults.hero?.imageAlt,
    }),
  ],
}
