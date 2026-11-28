import type { GroupField } from 'payload'
import { validateText, validateUrlOrPath } from '../shared/validators'
import { createHeroFields, createEventsFields, createActiveSectionField } from '../shared/fields'
import { iedcDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Payload CMS editable field schema for IedcTemplate.
 * Mirrors the About/Alumni architectural pattern with fallback-to-default validation.
 */
export const iedcFields: GroupField = {
  name: 'iedc',
  type: 'group',
  label: 'IEDC Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'iedc' || siblingData?.template === 'iedc',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: iedcDefaults.hero?.title,
      titleDescription: 'Main heading for the IEDC page hero.',
      descriptionPlaceholder: iedcDefaults.hero?.description,
      descriptionDescription: 'Introductory description of the IEDC incubator and culture.',
      backgroundImageDescription: 'Hero background photo of innovators or startup team.',
      imageAltPlaceholder: iedcDefaults.hero?.imageAlt,
    }),

    /* 2. Overview Section */
    {
      name: 'overview',
      type: 'group',
      label: 'Overview Section Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Overview section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 80,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 80 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Category badge displayed above title (e.g. OVERVIEW).',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 140,
          validate: validateText({ label: 'Section Title', min: 3, max: 140 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Main heading for the IEDC Overview section.',
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: 1500,
          validate: validateText({ label: 'Description', min: 10, max: 1500 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Detailed narrative text. Use double line breaks for paragraph breaks.',
          },
        },
        {
          name: 'image',
          label: 'Featured Prototyping Lab Image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Image Alt Text', max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'imageBadge',
          label: 'Image Badge Text',
          type: 'text',
          maxLength: 80,
          validate: validateText({ label: 'Image Badge Text', max: 80 }),
          admin: {
            description: 'Badge overlay on the photo (e.g. KSUM Affiliated).',
          },
        },
      ],
    },

    /* 3. Vision & Mission Section */
    {
      name: 'visionMission',
      type: 'group',
      label: 'Vision & Mission Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'visionMission',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
        },
        {
          name: 'items',
          label: 'Vision & Mission Cards',
          type: 'array',
          minRows: 1,
          maxRows: 4,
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
              label: 'Description / Quote',
              type: 'textarea',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Description', required: true, max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                components: {
                  Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
                },
              },
            },
            {
              name: 'icon',
              label: 'Icon Identifier',
              type: 'text',
              maxLength: 40,
            },
          ],
        },
      ],
    },

    /* 4. Objectives Section */
    {
      name: 'objectives',
      type: 'group',
      label: 'Objectives Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'objectives',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
        },
        {
          name: 'items',
          label: 'Objective Cards',
          type: 'array',
          minRows: 1,
          maxRows: 12,
          fields: [
            {
              name: 'title',
              label: 'Objective Title',
              type: 'text',
              required: true,
              maxLength: 100,
            },
            {
              name: 'description',
              label: 'Objective Description',
              type: 'textarea',
              required: true,
              maxLength: 400,
            },
          ],
        },
      ],
    },

    /* 5. Activities / Latest Section */
    createEventsFields({
      name: 'activities',
      label: 'Latest from IEDC Content',
      tagDescription:
        'Activities and events are automatically populated from the News & Events collection tagged with IEDC. To manage events, use the News & Events collection in the sidebar.',
      eyebrowPlaceholder: iedcDefaults.activities?.eyebrow,
      titlePlaceholder: iedcDefaults.activities?.title,
      pinnedDescription:
        'Leave empty to automatically display latest activities/events tagged with IEDC. Or select specific events to pin them in custom order.',
    }),

    /* 6. Facilities / Awards Section */
    {
      name: 'facilities',
      type: 'group',
      label: 'Awards & Facilities Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'facilities',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
        },
        {
          name: 'subtitle',
          label: 'Subtitle',
          type: 'textarea',
          maxLength: 300,
        },
        {
          name: 'items',
          label: 'Facility / Award Cards',
          type: 'array',
          minRows: 1,
          maxRows: 6,
          fields: [
            {
              name: 'title',
              label: 'Card Title',
              type: 'text',
              required: true,
              maxLength: 120,
            },
            {
              name: 'description',
              label: 'Short Description',
              type: 'textarea',
              maxLength: 300,
            },
            {
              name: 'image',
              label: 'Photo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'imageAlt',
              label: 'Image Alt Text',
              type: 'text',
              maxLength: 120,
            },
            {
              name: 'href',
              label: 'Link / URL (Optional)',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    },

    /* 7. Banner Section */
    {
      name: 'banner',
      type: 'group',
      label: 'Accent Banner Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'banner',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 80,
        },
        {
          name: 'title',
          label: 'Statement Title',
          type: 'text',
          maxLength: 160,
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: 400,
        },
      ],
    },

    /* 7. Team Section */
    {
      name: 'team',
      type: 'group',
      label: 'Meet Our Team Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'team',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Description',
          type: 'textarea',
          maxLength: 400,
        },
        {
          name: 'members',
          label: 'Team Members',
          type: 'array',
          minRows: 1,
          maxRows: 16,
          fields: [
            {
              name: 'name',
              label: 'Full Name',
              type: 'text',
              required: true,
              maxLength: 80,
            },
            {
              name: 'role',
              label: 'Role / Designation',
              type: 'text',
              required: true,
              maxLength: 80,
            },
            {
              name: 'department',
              label: 'Department / Unit',
              type: 'text',
              maxLength: 80,
            },
            {
              name: 'image',
              label: 'Portrait Photo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'imageAlt',
              label: 'Image Alt Text',
              type: 'text',
              maxLength: 100,
            },
            {
              name: 'linkedin',
              label: 'LinkedIn / Social Link',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    },

    /* 8. Gallery Section */
    {
      name: 'gallery',
      type: 'group',
      label: 'Gallery Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'gallery',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Description',
          type: 'textarea',
          maxLength: 400,
        },
        {
          name: 'images',
          label: 'Gallery Photos',
          type: 'array',
          minRows: 1,
          maxRows: 12,
          fields: [
            {
              name: 'title',
              label: 'Photo Caption / Title',
              type: 'text',
              maxLength: 100,
            },
            {
              name: 'image',
              label: 'Photo Upload',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'imageAlt',
              label: 'Image Alt Text',
              type: 'text',
              maxLength: 120,
            },
            {
              name: 'badge',
              label: 'Overlay Category Badge',
              type: 'text',
              maxLength: 40,
            },
          ],
        },
      ],
    },
  ],
}
