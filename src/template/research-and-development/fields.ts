import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText } from '../shared/validators'
import { researchAndDevelopmentDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Payload CMS editable field schema for ResearchAndDevelopmentTemplate.
 * Mirrors the Department/Committees architectural pattern.
 */
export const researchAndDevelopmentFields: GroupField = {
  name: 'research-and-development',
  type: 'group',
  label: 'Research & Development Cell Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'research-and-development' ||
      siblingData?.template === 'research-and-development',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: researchAndDevelopmentDefaults.hero?.title,
      descriptionPlaceholder: researchAndDevelopmentDefaults.hero?.description,
      imageAltPlaceholder: researchAndDevelopmentDefaults.hero?.imageAlt,
    }),

    /* 2. Overview Section */
    {
      name: 'overview',
      type: 'group',
      label: 'About R&D Section Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the About R&D section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'ABOUT THE R&D CELL',
          maxLength: 80,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Driving Academic Excellence & Technology Translation',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Section Narrative (Separate paragraphs with an empty line)',
          type: 'textarea',
          admin: {
            description: 'Main overview text describing the R&D cell mandate. Paragraphs separated by blank lines will render cleanly.',
          },
        },
        {
          name: 'image',
          label: 'Featured Laboratory Photo',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'High-quality photograph of researchers and technology in the R&D lab.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
      ],
    },

    /* 3. Focus Areas & Objectives Section */
    {
      name: 'objectives',
      type: 'group',
      label: 'Focus Areas & Objectives Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'objectives',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Focus Areas & Objectives section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: 'FOCUS AREAS',
          maxLength: 60,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Our Objectives',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Objective Cards',
          minRows: 1,
          maxRows: 8,
          labels: {
            singular: 'Objective Card',
            plural: 'Objective Cards',
          },
          fields: [
            {
              name: 'number',
              label: 'Card Number (e.g. 01, 02)',
              type: 'text',
              maxLength: 10,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'icon',
              label: 'Card Icon',
              type: 'select',
              defaultValue: 'search',
              options: [
                { label: 'Search / Research (Magnifying Glass)', value: 'search' },
                { label: 'Innovation (Lightbulb)', value: 'lightbulb' },
                { label: 'Entrepreneurship (Rocket)', value: 'rocket' },
                { label: 'Industry Collaboration (Network / Nodes)', value: 'network' },
              ],
            },
            {
              name: 'title',
              label: 'Objective Title',
              type: 'text',
              required: true,
              maxLength: 100,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              label: 'Objective Description',
              type: 'textarea',
              maxLength: 300,
              admin: {
                components: {
                  Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
                },
              },
            },
          ],
        },
      ],
    },

    /* 4. Faculty Coordinator Section */
    {
      name: 'faculty',
      type: 'group',
      label: 'Faculty Coordinator Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'faculty',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Faculty Coordinator section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: '-Faculty Coordinator',
          maxLength: 60,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'heading',
          label: 'Heading',
          type: 'text',
          defaultValue: 'Guide , Mentor , Inspire.',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'message',
          label: 'Mentorship Message',
          type: 'textarea',
          maxLength: 800,
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Detailed mentorship message for the R&D cell.',
          },
        },
        {
          name: 'name',
          label: 'Faculty Name',
          type: 'text',
          defaultValue: 'Dr. Afeefa K. M.',
          maxLength: 100,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'designation',
          label: 'Designation / Role',
          type: 'text',
          defaultValue: 'Faculty In Charge',
          maxLength: 100,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'email',
          label: 'Contact Email',
          type: 'text',
          defaultValue: 'placement@college.edu',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'photo',
          label: 'Faculty Portrait Photo',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'High quality portrait photograph of the faculty coordinator.',
          },
        },
      ],
    },

    /* 4. Captured Moments (Highlights) Section */
    {
      name: 'highlights',
      type: 'group',
      label: 'Captured Moments Highlights Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'highlights',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Captured Moments section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: 'KEY HIGHLIGHTS',
          maxLength: 60,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Captured Moments',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Highlight Cards',
          minRows: 1,
          maxRows: 6,
          labels: {
            singular: 'Highlight Card',
            plural: 'Highlight Cards',
          },
          fields: [
            {
              name: 'title',
              label: 'Card Title',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Card Title', required: true, max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              label: 'Card Description',
              type: 'textarea',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Card Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                components: {
                  Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
                },
                description: 'Optional description overlaid on card hover or permanently displayed.',
              },
            },
            {
              name: 'image',
              label: 'Card Image',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Photograph representing the highlight.',
              },
            },
            {
              name: 'imageAlt',
              label: 'Image Alt Text',
              type: 'text',
              maxLength: 120,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },
  ],
}
