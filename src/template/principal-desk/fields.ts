import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { principalDeskDefaults } from './defaults'

/**
 * Payload CMS editable Field definitions for Principal Desk template.
 * Follows the project-wide SectionNavigator architecture matching About Us.
 */
export const principalDeskFields: GroupField = {
  name: 'principal-desk',
  type: 'group',
  label: 'Principal Desk Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'principal-desk' ||
      siblingData?.template === 'principal-desk',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* Section 1: Hero */
    createHeroFields({
      titlePlaceholder: principalDeskDefaults.hero?.title,
      descriptionPlaceholder: principalDeskDefaults.hero?.description,
      imageAltPlaceholder: principalDeskDefaults.hero?.imageAlt,
    }),

    /* Section 2: Principal's Desk & Message */
    {
      name: 'desk',
      type: 'group',
      label: "Principal's Desk & Message Content",
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'desk',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Desk & Message Section',
          defaultValue: true,
        },
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          label: 'Principal Portrait Photo',
        },
        {
          name: 'photoAlt',
          type: 'text',
          label: 'Photo Alt Text',
          defaultValue: 'Prof. Dr. Abdul Gafur M - Principal, KMCT College of Engineering',
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: "FROM THE PRINCIPAL'S DESK",
        },
        {
          name: 'title',
          type: 'text',
          label: 'Welcome Heading',
          defaultValue: 'Welcome to a New Academic Year At KMCT IETM',
        },
        {
          name: 'byline',
          type: 'text',
          label: 'Byline / Credentials Tag',
          defaultValue: 'BY PROF. DR. ABDUL GAFUR M, - B.Tech, M.Tech, Ph.D, FIE, SM-IEEE - 2026-2027',
        },
        {
          name: 'paragraphs',
          type: 'array',
          label: 'Message Paragraphs',
          labels: {
            singular: 'Paragraph',
            plural: 'Paragraphs',
          },
          fields: [
            {
              name: 'paragraph',
              type: 'textarea',
              label: 'Paragraph Content',
            },
          ],
        },
        {
          name: 'closingSalutation',
          type: 'text',
          label: 'Closing Salutation',
          defaultValue: 'Warm regards,',
        },
        {
          name: 'name',
          type: 'text',
          label: 'Principal Name',
          defaultValue: 'Dr. Abdul Gafur M',
        },
        {
          name: 'qualifications',
          type: 'text',
          label: 'Academic Degrees / Qualifications',
          defaultValue: 'B.Tech, M.Tech, Ph.D, FIE, SM-IEEE',
        },
        {
          name: 'badge',
          type: 'text',
          label: 'Designation Badge Text',
          defaultValue: 'Principal',
        },
      ],
    },
  ],
}
