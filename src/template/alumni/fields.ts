import type { GroupField } from 'payload'
import { validateText, validateUrlOrPath } from '../shared/validators'
import { createHeroFields, createEventsFields, createActiveSectionField } from '../shared/fields'
import { alumniDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Payload CMS editable field schema for AlumniTemplate.
 * Mirrors the About/MoU architectural pattern with fallback-to-default validation.
 */
export const alumniFields: GroupField = {
  name: 'alumni',
  type: 'group',
  label: 'Alumni Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'alumni' || siblingData?.template === 'alumni',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: alumniDefaults.hero?.title,
      titleDescription: 'Main heading for the Alumni page hero.',
      descriptionPlaceholder: alumniDefaults.hero?.description,
      descriptionDescription: 'Introductory description of the alumni network and community.',
      backgroundImageDescription: 'Hero background photo of graduates or alumni community.',
      imageAltPlaceholder: alumniDefaults.hero?.imageAlt,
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
            description: 'Category badge displayed above title (e.g. ABOUT OUR ASSOCIATION).',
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
            description: 'Main heading for the Alumni Overview section.',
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
          label: 'Convocation / Feature Image',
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
            description: 'Badge overlay on the photo (e.g. CONVOCATION & GRADUATION MILESTONES).',
          },
        },
        {
          name: 'stats',
          label: 'Statistic Metrics Strip',
          type: 'array',
          minRows: 1,
          maxRows: 4,
          fields: [
            {
              name: 'value',
              label: 'Metric Value',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.STAT_VALUE,
              validate: validateText({ label: 'Metric Value', required: true, max: CHARACTER_LIMITS.STAT_VALUE }),
              admin: {
                description: 'e.g. 20k+, 150+, 30+',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'label',
              label: 'Metric Label',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.STAT_LABEL,
              validate: validateText({ label: 'Metric Label', required: true, max: CHARACTER_LIMITS.STAT_LABEL }),
              admin: {
                description: 'e.g. ALUMNI WORLDWIDE, PARTNER CENTERS, YEARS OF HERITAGE',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 3. Notable Alumni Spotlight Section */
    {
      name: 'spotlight',
      type: 'group',
      label: 'Notable Alumni Spotlight Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'spotlight',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Spotlight section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
          admin: { description: 'e.g. SPOTLIGHT' },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: { description: 'e.g. Notable Alumni Spotlight' },
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Description',
          type: 'textarea',
          maxLength: 400,
          validate: validateText({ label: 'Subtitle', max: 400 }),
        },
        {
          name: 'items',
          label: 'Alumni Spotlight Members',
          type: 'array',
          minRows: 1,
          maxRows: 12,
          fields: [
            {
              name: 'name',
              label: 'Full Name',
              type: 'text',
              required: true,
              maxLength: 80,
            },
            {
              name: 'batch',
              label: 'Degree & Batch',
              type: 'text',
              maxLength: 80,
              admin: { description: 'e.g. B.Tech CSE — Batch 2017' },
            },
            {
              name: 'role',
              label: 'Job Title / Role',
              type: 'text',
              maxLength: 80,
              admin: { description: 'e.g. Lead Cloud Solutions Architect' },
            },
            {
              name: 'company',
              label: 'Company / Organization',
              type: 'text',
              maxLength: 80,
              admin: { description: 'e.g. Amazon Web Services' },
            },
            {
              name: 'image',
              label: 'Avatar Portrait Photo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'imageAlt',
              label: 'Avatar Alt Text',
              type: 'text',
              maxLength: 100,
            },
            {
              name: 'linkedin',
              label: 'LinkedIn Profile URL',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    },

    /* 4. Events & Conferences Section */
    createEventsFields({
      label: 'Events & Conferences Content',
      tagDescription:
        'Events displayed here are automatically populated from the News & Events collection tagged with Alumni. To manage events, use the News & Events collection in the sidebar.',
      eyebrowPlaceholder: alumniDefaults.events?.eyebrow,
      titlePlaceholder: alumniDefaults.events?.title,
      pinnedDescription:
        'Leave empty to automatically display latest events tagged with Alumni. Or select specific events to pin them in custom order.',
    }),

    /* 5. Gallery Section */
    {
      name: 'gallery',
      type: 'group',
      label: 'Captured Memories Gallery Content',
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
            description: 'Uncheck to explicitly hide the Gallery section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
          admin: { description: 'e.g. GALLERY' },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: { description: 'e.g. Captured in Events & Memories' },
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Description',
          type: 'textarea',
          maxLength: 400,
          validate: validateText({ label: 'Subtitle', max: 400 }),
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
              admin: { description: 'e.g. CONVOCATION, CAMPUS, GRADUATION' },
            },
          ],
        },
      ],
    },
  ],
}
