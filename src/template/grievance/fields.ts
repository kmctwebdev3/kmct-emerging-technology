import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { grievanceDefaults } from './defaults'

/**
 * Payload CMS editable Field definitions for Grievance template.
 * Follows the project-wide SectionNavigator architecture matching About Us and other pages.
 */
export const grievanceFields: GroupField = {
  name: 'grievance',
  type: 'group',
  label: 'Grievance Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'grievance' ||
      siblingData?.template === 'grievance',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* Section 1: Hero */
    createHeroFields({
      titlePlaceholder: grievanceDefaults.hero?.title,
      descriptionPlaceholder: grievanceDefaults.hero?.description,
      imageAltPlaceholder: grievanceDefaults.hero?.imageAlt,
    }),

    /* Section 2: About The Cell (Overview) */
    {
      name: 'overview',
      type: 'group',
      label: 'About The Cell Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show About The Cell Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: '— ABOUT THE CELL',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: 'A Transparent, Impartial & Fair Campus Environment',
        },
        {
          name: 'paragraphs',
          type: 'array',
          label: 'Narrative Paragraphs',
          labels: {
            singular: 'Paragraph',
            plural: 'Paragraphs',
          },
          fields: [
            {
              name: 'paragraph',
              type: 'textarea',
              label: 'Paragraph Text',
            },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Featured Image',
        },
        {
          name: 'imageAlt',
          type: 'text',
          label: 'Image Alt Text',
        },
      ],
    },

    /* Section 3: Grievance Form & Information */
    {
      name: 'form',
      type: 'group',
      label: 'Grievance Form & Information Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'form',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Grievance Form Section',
          defaultValue: true,
        },
        {
          name: 'cardTitle',
          type: 'text',
          label: 'Left Card Title',
          defaultValue: 'We take every complaint seriously.',
        },
        {
          name: 'cardSubtitle',
          type: 'textarea',
          label: 'Left Card Subtitle',
          defaultValue: 'Fill in the form and it goes straight to the cell you choose.',
        },
        {
          name: 'contactEmail',
          type: 'text',
          label: 'Contact Email',
          defaultValue: 'sgc@kmctceet.org',
        },
        {
          name: 'submitButtonText',
          type: 'text',
          label: 'Submit Button Text',
          defaultValue: 'Submit grievance',
        },
      ],
    },
  ],
}

