import type { GroupField } from 'payload'
import { validateText, validateUrlOrPath } from '../shared/validators'
import { createHeroFields, createEventsFields, createActiveSectionField } from '../shared/fields'
import { iicDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Payload CMS editable field schema for IicTemplate.
 * Mirrors the Department/Committees architectural pattern.
 */
export const iicFields: GroupField = {
  name: 'iic',
  type: 'group',
  label: 'IIC Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'iic' || siblingData?.template === 'iic',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: iicDefaults.hero?.title,
      titleDescription: "Main heading for the Institution's Innovation Council page hero.",
      descriptionPlaceholder: iicDefaults.hero?.description,
      descriptionDescription:
        'Introductory description of IIC initiatives, student entrepreneurship, and innovations.',
      backgroundImageDescription:
        'Background image representing student innovation, prototypes, and IIC ecosystem.',
      imageAltPlaceholder: iicDefaults.hero?.imageAlt,
    }),

    /* 2. Overview Section */
    {
      name: 'overview',
      type: 'group',
      label: 'IIC Overview Content',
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
            description: 'Uncheck to explicitly hide the IIC Overview section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: '-OVERVIEW',
          maxLength: 80,
          admin: {
            placeholder: '-OVERVIEW',
            description: 'Small uppercase subtitle tag above the main heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue:
            'A Platform for Innovation, Entrepreneurship and Student–Led Problem Solving',
          maxLength: 140,
          admin: {
            placeholder: 'A Platform for Innovation, Entrepreneurship and Student–Led Problem Solving',
            description: 'Main heading for the IIC Overview section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Section Narrative (Separate paragraphs with an empty line)',
          type: 'textarea',
          admin: {
            description:
              'Main overview text describing IIC mission and student incubation ecosystem. Paragraphs separated by blank lines will render cleanly.',
          },
        },
        {
          name: 'image',
          label: 'Featured Maker Space Laboratory Photo',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description:
              'High-quality photograph of students and projects in the IIC innovation lab.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: 120,
          admin: {
            placeholder: 'Students working in the IIC innovation maker lab',
            description: 'Descriptive alt text for the maker space laboratory photo.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'badges',
          type: 'array',
          label: 'Feature Badges / Pillar Mini-Cards',
          minRows: 1,
          maxRows: 6,
          labels: {
            singular: 'Feature Badge',
            plural: 'Feature Badges',
          },
          fields: [
            {
              name: 'icon',
              label: 'Badge Icon',
              type: 'select',
              defaultValue: 'sliders',
              options: [
                { label: 'Sliders / Levels (Encourage / Innovation)', value: 'sliders' },
                { label: 'Sparkle / Diamond (Support / Entrepreneurship)', value: 'sparkle' },
                { label: 'Globe / Network (Create / Real-World Impact)', value: 'globe' },
              ],
            },
            {
              name: 'title',
              label: 'Primary Title (e.g. Encourage)',
              type: 'text',
              required: true,
              maxLength: 60,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'subtitle',
              label: 'Subtitle (e.g. Innovation)',
              type: 'text',
              maxLength: 80,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 3. Why IIC / Innovation Ecosystem Section */
    {
      name: 'ecosystem',
      type: 'group',
      label: 'Why IIC / Ecosystem Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'ecosystem',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Why IIC / Ecosystem section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'WHY IIC',
          maxLength: 80,
          admin: {
            placeholder: 'WHY IIC',
            description: 'Small uppercase tag above the ecosystem heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Building a Stronger Innovation Ecosystem',
          maxLength: 140,
          admin: {
            placeholder: 'Building a Stronger Innovation Ecosystem',
            description: 'Main heading for the Why IIC / Ecosystem section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Ecosystem Pillar Cards',
          minRows: 1,
          maxRows: 8,
          labels: {
            singular: 'Pillar Card',
            plural: 'Pillar Cards',
          },
          fields: [
            {
              name: 'icon',
              label: 'Pillar Icon',
              type: 'select',
              defaultValue: 'bulb',
              options: [
                { label: 'Lightbulb (Innovation Culture)', value: 'bulb' },
                { label: 'Mentor at Board (Mentorship)', value: 'mentorship' },
                { label: 'Megaphone / Speaker (Startup Readiness)', value: 'startup' },
                { label: 'Briefcase (Industry Connect)', value: 'industry' },
              ],
            },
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
              },
            },
          ],
        },
      ],
    },

    /* 4. KIIC Incubation Section */
    {
      name: 'kiic',
      type: 'group',
      label: 'KIIC Incubation Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'kiic',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the KIIC section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: '-KIIC',
          maxLength: 80,
          admin: {
            placeholder: '-KIIC',
            description: 'Small uppercase tag above the incubation centre heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'KIIC — KMCT Innovation & Incubation Centre',
          maxLength: 140,
          admin: {
            placeholder: 'KIIC — KMCT Innovation & Incubation Centre',
            description: 'Main heading for the incubation centre section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Section Narrative (Separate paragraphs with an empty line)',
          type: 'textarea',
          admin: {
            description:
              'Narrative describing KIIC infrastructure, venture support, and student incubation. Paragraphs separated by blank lines will render cleanly.',
          },
        },
        {
          name: 'image',
          label: 'Incubation Lab Image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Photograph of the KIIC incubation centre lab and computer systems.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: 120,
          admin: {
            placeholder: 'KIIC incubation lab workstations and facilities',
            description: 'Descriptive alt text for the incubation lab photo.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'buttonText',
          label: 'CTA Button Label',
          type: 'text',
          defaultValue: 'Explore KIIC ↗',
          maxLength: 60,
          admin: {
            placeholder: 'Explore KIIC ↗',
            description: 'Text displayed on the call-to-action button.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'buttonLink',
          label: 'CTA Button URL',
          type: 'text',
          defaultValue: 'https://kiic.kmct.edu.in',
          admin: {
            description:
              'Destination URL for the Explore KIIC button (e.g. https://kiic.kmct.edu.in).',
          },
        },
      ],
    },

    /* 5. Key Objectives Section */
    {
      name: 'keyObjectives',
      type: 'group',
      label: 'Key Objectives Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'keyObjectives',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Key Objectives section.',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Our Key Objectives',
          maxLength: 120,
          admin: {
            placeholder: 'Our Key Objectives',
            description: 'Main heading for the Key Objectives section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Objective Cards',
          minRows: 1,
          maxRows: 12,
          labels: {
            singular: 'Objective Card',
            plural: 'Objective Cards',
          },
          fields: [
            {
              name: 'number',
              label: 'Card Number (e.g. 01)',
              type: 'text',
              maxLength: 10,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'title',
              label: 'Objective Title',
              type: 'text',
              required: true,
              maxLength: 80,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              label: 'Objective Description',
              type: 'textarea',
              maxLength: 250,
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

    /* 6. Events & Workshops Section */
    createEventsFields({
      label: 'IIC Events & Workshops Content',
      tagDescription:
        'Events displayed here are automatically populated from the News & Events collection tagged with IIC. To manage events, use the News & Events collection in the sidebar.',
      eyebrowPlaceholder: iicDefaults.events?.eyebrow,
      titlePlaceholder: iicDefaults.events?.title,
      pinnedDescription:
        'Leave empty to automatically display latest events tagged with IIC. Or select specific events to pin them in custom order.',
    }),

    /* 7. Faculty Coordinator Section */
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
            placeholder: '-Faculty Coordinator',
            description: 'Small uppercase tag above the mentorship heading.',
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
            placeholder: 'Guide , Mentor , Inspire.',
            description: 'Mentorship heading phrase.',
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
            description: 'Detailed mentorship message for the IIC innovation cell.',
          },
        },
        {
          name: 'name',
          label: 'Faculty Name',
          type: 'text',
          defaultValue: 'Dr. Afeefa K. M.',
          maxLength: 100,
          admin: {
            placeholder: 'Dr. Afeefa K. M.',
            description: 'Full name and title of the faculty coordinator.',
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
            placeholder: 'Faculty In Charge',
            description: 'Role or designation (e.g. Faculty In Charge, Convenor).',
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
            placeholder: 'coordinator@college.edu',
            description: 'Official email address for IIC inquiries.',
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
  ],
}

