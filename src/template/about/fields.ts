import type { GroupField, Validate } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { aboutDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Validates text fields according to project-wide fallback-to-default architecture:
 * - Empty ("") or whitespace-only ("   ") values on optional fields return true (valid),
 *   allowing the page resolver to cleanly fall back to developer defaults.
 * - Non-empty strings are validated against min & max character constraints.
 */
export const validateText = (options?: {
  label?: string
  min?: number
  max?: number
  required?: boolean
}): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true
    }

    if (typeof value !== 'string')
      return `${options?.label || 'This field'} must be a valid text string.`

    const trimmed = value.trim()

    if (trimmed.length === 0) {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true // Whitespace-only treats as empty -> valid -> fallback to default
    }

    if (options?.min !== undefined && trimmed.length < options.min) {
      return `${options?.label || 'This field'} must be at least ${options.min} characters.`
    }

    if (options?.max !== undefined && trimmed.length > options.max) {
      return `${options?.label || 'This field'} must be no more than ${options.max} characters.`
    }

    return true
  }
}

/**
 * Custom business rule: validates relative path (e.g. /about, #cta) or absolute URL.
 */
export const validateUrlOrPath = (options?: { required?: boolean }): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return 'Target link is required.'
      return true
    }
    if (typeof value !== 'string') return 'Target link must be a text string.'
    const trimmed = value.trim()
    if (trimmed.length === 0) {
      if (options?.required) return 'Target link is required.'
      return true
    }
    const isPath = trimmed.startsWith('/') || trimmed.startsWith('#')
    let isUrl = false
    try {
      new URL(trimmed)
      isUrl = true
    } catch (_e) {
      isUrl = false
    }
    if (!isPath && !isUrl) {
      return 'Target link must be a valid relative path (e.g. /about) or absolute URL (e.g. https://example.com).'
    }
    return true
  }
}

/**
 * Payload CMS editable field schema for AboutTemplate.
 */
export const aboutFields: GroupField = {
  name: 'about',
  type: 'group',
  label: 'About Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'about',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: aboutDefaults.hero?.title,
      descriptionPlaceholder: aboutDefaults.hero?.description,
      imageAltPlaceholder: aboutDefaults.hero?.imageAlt,
    }),

    /* 2. About Introduction Section */
    {
      name: 'aboutIntroduction',
      type: 'group',
      label: 'About Introduction Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'aboutIntroduction',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the About Introduction section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', min: 2, max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: `Section category/eyebrow (2–${CHARACTER_LIMITS.EYEBROW} chars, leave empty for default).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          maxLength: 55,
          validate: validateText({ label: 'Section Title', min: 3, max: 55 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Section he55g (3–100 chars, leave empty for default).',
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: 800,
          validate: validateText({ label: 'Description', min: 10, max: 800 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Detailed introductory text (10–800 chars, leave empty for default).',
          },
        },
        {
          name: 'image',
          label: 'Feature Image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Feature image displayed alongside introductory content.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Feature Image Alt Text',
          type: 'text',
          maxLength: CHARACTER_LIMITS.IMAGE_ALT,
          validate: validateText({ label: 'Feature Image Alt Text', max: CHARACTER_LIMITS.IMAGE_ALT }),
          admin: {
            description: `Accessible description of the feature image for SEO and screen readers (max ${CHARACTER_LIMITS.IMAGE_ALT} chars).`,
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
      ],
    },

    /* 3. Statistics Section */
    {
      name: 'stats',
      type: 'group',
      label: 'Statistics Bar Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'stats',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Statistics Bar on this page.',
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Statistics Items',
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
              label: 'Metric Value (e.g. 16+, 991+)',
              maxLength: CHARACTER_LIMITS.STAT_VALUE,
              validate: validateText({ label: 'Metric Value', required: true, max: CHARACTER_LIMITS.STAT_VALUE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'label',
              type: 'text',
              required: true,
              label: 'Metric Label (e.g. YEARS OF EXCELLENCE)',
              maxLength: CHARACTER_LIMITS.STAT_LABEL,
              validate: validateText({ label: 'Metric Label', required: true, max: CHARACTER_LIMITS.STAT_LABEL }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 4. Vision & Mission Section */
    {
      name: 'visionMission',
      type: 'group',
      label: 'Vision & Mission Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'visionMission',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Vision & Mission section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', min: 2, max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Section badge/category (leave empty for "FACILITIES").',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 100,
          validate: validateText({ label: 'Section Title', min: 3, max: 100 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Section heading (leave empty for "Vision & Mission").',
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Vision & Mission Cards',
          fields: [
            {
              name: 'title',
              label: 'Card Title',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Card Title', required: true, min: 3, max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              label: 'Card Description',
              type: 'textarea',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Card Description', required: true, min: 10, max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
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

    /* 5. Leadership Section */
    {
      name: 'leadership',
      type: 'group',
      label: 'Leadership Messages Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'leadership',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Leadership section on this page.',
          },
        },
        {
          name: 'members',
          label: 'Leadership Members',
          type: 'array',
          admin: {
            description: 'Leave empty to inherit developer defaults.',
          },
          fields: [
            {
              name: 'name',
              label: 'Member Name',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Member Name', required: true, min: 2, max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'role',
              label: 'Designation / Role',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({
                label: 'Designation / Role',
                required: true,
                min: 2,
                max: CHARACTER_LIMITS.CARD_TITLE,
              }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'title',
              label: 'Message Title',
              type: 'text',
              maxLength: CHARACTER_LIMITS.TITLE,
              validate: validateText({ label: 'Message Title', max: CHARACTER_LIMITS.TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
                description: 'Message headline (e.g. CEO Message About Business Success and Growth).',
              },
            },
            {
              name: 'messages',
              label: 'Leadership Messages',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'message',
                  type: 'textarea',
                  required: true,
                  maxLength: 1000,
                  validate: validateText({
                    label: 'Leadership Message',
                    required: true,
                    min: 10,
                    max: 1000,
                  }),
                  admin: {
                    components: {
                      Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
                    },
                  },
                },
              ],
            },
            {
              name: 'image',
              label: 'Photo',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },

    /* 6. Organogram Banner Section */
    {
      name: 'organogram',
      type: 'group',
      label: 'Organogram Banner Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'organogram',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Organogram banner on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', min: 2, max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            description: 'Category eyebrow (leave empty for "-COLLEGE STRUCTURE").',
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          maxLength: 100,
          validate: validateText({ label: 'Title', min: 3, max: 100 }),
          admin: {
            description: 'Banner headline (leave empty for "Explore our organogram").',
          },
        },
        {
          name: 'file',
          label: 'Organogram Document / Chart',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional downloadable PDF or chart. If uploaded, the button links directly to this document.',
          },
        },
        {
          name: 'button',
          label: 'Button',
          type: 'group',
          fields: [
            {
              name: 'label',
              label: 'Button Label',
              type: 'text',
              maxLength: 40,
            },
            {
              name: 'href',
              label: 'Fallback URL / Page Path',
              type: 'text',
              validate: validateUrlOrPath(),
              admin: {
                description: 'Used when no document is uploaded (defaults to "/organogram").',
              },
            },
          ],
        },
      ],
    },
  ],
}
