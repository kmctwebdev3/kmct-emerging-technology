import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { galleryDefaults } from './defaults'

export const galleryFields: GroupField = {
  name: 'gallery',
  type: 'group',
  label: 'Gallery Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'gallery',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: galleryDefaults.hero?.title,
      descriptionPlaceholder: galleryDefaults.hero?.description,
      imageAltPlaceholder: galleryDefaults.hero?.imageAlt,
    }),
  ],
}
