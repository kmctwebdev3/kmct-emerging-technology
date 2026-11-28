import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText, validateUrlOrPath } from '../shared/validators'
import { mouDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Payload CMS editable field schema for MouTemplate.
 * Mirrors the About/Department architectural pattern.
 */
export const mouFields: GroupField = {
  name: 'mou',
  type: 'group',
  label: 'MoU Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'mou' || siblingData?.template === 'mou',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: mouDefaults.hero?.title,
      descriptionPlaceholder: mouDefaults.hero?.description,
      imageAltPlaceholder: mouDefaults.hero?.imageAlt,
    }),

    /* 2. MoU Introduction Section */
    {
      name: 'mouIntroduction',
      type: 'group',
      label: 'MoU Introduction Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'mouIntroduction',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the MoU Introduction section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Category/tagline displayed above section title (e.g. COLLABORATION).',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Main heading for the MoU Introduction section.',
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: 1200,
          validate: validateText({ label: 'Description', min: 10, max: 1200 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Detailed narrative text. Use double line breaks for paragraph separation.',
          },
        },
        {
          name: 'image',
          label: 'Feature Image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Feature image displayed alongside introductory content (e.g. signing ceremony).',
          },
        },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Image Alt Text', max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Accessible description for SEO and screen readers.',
          },
        },
      ],
    },

    /* 3. What Our MoUs Enable (Highlights) Section */
    {
      name: 'highlights',
      type: 'group',
      label: 'What Our MoUs Enable Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'highlights',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the What Our MoUs Enable section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Category/tagline displayed above section title (e.g. KEY HIGHLIGHTS).',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Main heading for the highlights section.',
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
              validate: validateText({ label: 'Card Title', min: 2, max: CHARACTER_LIMITS.CARD_TITLE }),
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
                description: 'Optional brief narrative overlay description.',
              },
            },
            {
              name: 'image',
              label: 'Card Image',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Background feature photo for this highlight card.',
              },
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
          ],
        },
      ],
    },

    /* 4. Building Partnerships for Progress (CTA) Section */
    {
      name: 'cta',
      type: 'group',
      label: 'Partnership CTA Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'cta',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Partnership CTA section on this page.',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Headline for the partnership CTA.',
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: 500,
          validate: validateText({ label: 'Description', max: 500 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Call to action narrative text.',
          },
        },
        {
          name: 'buttonText',
          label: 'Button Label',
          type: 'text',
          maxLength: 50,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Action button text (e.g. View →).',
          },
        },
        {
          name: 'buttonLink',
          label: 'Button Link',
          type: 'text',
          validate: validateUrlOrPath({ required: false }),
          admin: {
            description: 'Destination URL or path (e.g. /contact or /mou/partners).',
          },
        },
      ],
    },

    /* 5. MoU Gallery Section */
    {
      name: 'gallery',
      type: 'group',
      label: 'MoU Gallery Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'gallery',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the MoU Gallery section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Category/tagline displayed above section title (e.g. OUR MANAGEMENT).',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 2, max: 120 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Main heading for the gallery section (e.g. Gallery).',
          },
        },
        {
          name: 'images',
          type: 'array',
          label: 'Gallery Photos',
          minRows: 1,
          maxRows: 12,
          labels: {
            singular: 'Photo',
            plural: 'Photos',
          },
          fields: [
            {
              name: 'image',
              label: 'Photo Asset',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'title',
              label: 'Caption / Title',
              type: 'text',
              maxLength: 100,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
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
          ],
        },
      ],
    },
  ],
}
