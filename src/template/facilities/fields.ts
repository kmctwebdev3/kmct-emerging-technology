import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { facilitiesDefaults } from './defaults'

/**
 * Payload CMS editable Field definitions for Facilities template.
 * Follows the project-wide SectionNavigator architecture.
 */
export const facilitiesFields: GroupField = {
  name: 'facilities',
  type: 'group',
  label: 'Facilities Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'facilities' ||
      siblingData?.template === 'facilities',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: facilitiesDefaults.hero?.title,
      descriptionPlaceholder: facilitiesDefaults.hero?.description,
      imageAltPlaceholder: facilitiesDefaults.hero?.imageAlt,
    }),
    {
      name: 'intro',
      type: 'group',
      label: 'Intro Header Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'intro',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Intro Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: '— ABOUT OUR FACILITIES',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Heading (First Part)',
          defaultValue: 'More Than Degree ,',
        },
        {
          name: 'highlightText',
          type: 'text',
          label: 'Heading (Highlighted Accent Text)',
          defaultValue: 'A World Of Possibilities',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Overview Description',
          defaultValue:
            'At KMCT College of Engineering, we believe world-class infrastructure is the foundation of exceptional education. Our state-of-the-art laboratories, modern computing facilities, and dedicated research spaces empower students to transform curiosity into real-world innovation.\n\nFrom high-performance computing centers to precision engineering workshops, every facility is meticulously designed to support industry-aligned learning, collaborative research, and hands-on technical excellence.',
        },
      ],
    },
    {
      name: 'facilities',
      type: 'group',
      label: 'Facilities Grid Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'facilities',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Facilities Grid',
          defaultValue: true,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Facility Cards',
          labels: {
            singular: 'Facility Card',
            plural: 'Facility Cards',
          },
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Facility Name',
              required: true,
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Facility Photo',
            },
            {
              name: 'imageAlt',
              type: 'text',
              label: 'Image Alt Text',
            },
            {
              name: 'href',
              type: 'text',
              label: 'Link URL (optional)',
              defaultValue: '#',
            },
          ],
        },
      ],
    },
  ],
}
