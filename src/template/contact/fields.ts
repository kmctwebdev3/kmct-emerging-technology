import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText } from '../shared/validators'
import { contactDefaults } from './defaults'

export const contactFields: GroupField = {
  name: 'contact',
  type: 'group',
  label: 'Contact Template Fields',
  admin: {
    condition: (_, siblingData) => siblingData?.template === 'contact',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: contactDefaults.hero?.title,
      descriptionPlaceholder: contactDefaults.hero?.description,
      imageAltPlaceholder: contactDefaults.hero?.imageAlt,
    }),

    /* 2. Contact Info Section */
    {
      name: 'contactInfo',
      type: 'ui',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'contactInfo',
        components: {
          Field: '@/admin/components/ContactSettingsHint/ContactSettingsHint#ContactSettingsHint',
        },
      },
    },

    /* 3. Map Section */
    {
      name: 'map',
      type: 'group',
      label: 'Map Section Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'map',
        hideGutter: false,
      },
      fields: [
        {
          name: 'showSection',
          type: 'checkbox',
          label: 'Show Map Section',
          defaultValue: true,
          admin: {
            description: 'Toggle to show or hide the map section on the contact page',
          },
        },
        {
          name: 'heading',
          type: 'text',
          label: 'Card Heading',
          maxLength: 100,
          validate: validateText({ label: 'Heading', min: 3, max: 100 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'address',
          type: 'textarea',
          label: 'Map Address',
          maxLength: 200,
          validate: validateText({ label: 'Address', min: 5, max: 200 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
          },
        },
        {
          name: 'directionsUrl',
          type: 'text',
          label: 'Get Directions URL (The Button)',
          admin: {
            description: 'The link for the "Get Directions" button. This opens a new tab for driving navigation. Example: https://maps.app.goo.gl/...',
          },
        },
        {
          name: 'embedUrl',
          type: 'text',
          label: 'Map Embed URL (The Background Map)',
          admin: {
            description: 'Overrides the interactive background map. To get this: Google Maps -> Share -> "Embed a map" -> Copy ONLY the link inside the src="..." quotes. Example: https://www.google.com/maps/embed?pb=...',
          },
        },
      ],
    },
  ],
}
