import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { iqacDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'
import { validateText } from '../shared/validators'

/**
 * Payload CMS editable field schema for IqacTemplate.
 */
export const iqacFields: GroupField = {
  name: 'iqac',
  type: 'group',
  label: 'IQAC Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'iqac',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: iqacDefaults.hero?.title,
      descriptionPlaceholder: iqacDefaults.hero?.description,
      imageAltPlaceholder: iqacDefaults.hero?.imageAlt,
    }),

    /* 2. Coordinator Message Section */
    {
      name: 'coordinator',
      type: 'group',
      label: 'Coordinator Message Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'coordinator',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.coordinator?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.coordinator?.title,
        },
        {
          name: 'name',
          type: 'text',
          label: 'Coordinator Name',
          defaultValue: iqacDefaults.coordinator?.name,
        },
        {
          name: 'designation',
          type: 'text',
          label: 'Designation',
          defaultValue: iqacDefaults.coordinator?.designation,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role Label',
          defaultValue: iqacDefaults.coordinator?.role,
        },
        {
          name: 'message',
          type: 'textarea',
          label: 'Message Content',
          defaultValue: iqacDefaults.coordinator?.message,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Coordinator Portrait',
        },
      ],
    },

    /* 3. Statistics Strip Section */
    {
      name: 'stats',
      type: 'group',
      label: 'Statistics Strip Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'stats',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Metric Items',
          labels: {
            singular: 'Metric',
            plural: 'Metrics',
          },
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Metric Value (e.g. 02, 84%)',
              maxLength: CHARACTER_LIMITS.STAT_VALUE,
              validate: validateText({ label: 'Metric Value', max: CHARACTER_LIMITS.STAT_VALUE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'label',
              type: 'text',
              label: 'Metric Label',
              maxLength: CHARACTER_LIMITS.STAT_LABEL,
              validate: validateText({ label: 'Metric Label', max: CHARACTER_LIMITS.STAT_LABEL }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 4. About the IQAC Section */
    {
      name: 'about',
      type: 'group',
      label: 'About the IQAC Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'about',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.about?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.about?.title,
        },
        {
          name: 'paragraphs',
          type: 'array',
          label: 'Narrative Paragraphs',
          fields: [
            {
              name: 'paragraph',
              type: 'textarea',
              label: 'Paragraph Text',
            },
          ],
        },
        {
          name: 'quote',
          type: 'group',
          label: 'Featured Quote Callout',
          fields: [
            {
              name: 'text',
              type: 'textarea',
              label: 'Quote Text',
              defaultValue: iqacDefaults.about?.quote?.text,
            },
            {
              name: 'author',
              type: 'text',
              label: 'Author / Attribution',
              defaultValue: iqacDefaults.about?.quote?.author,
            },
            {
              name: 'role',
              type: 'text',
              label: 'Author Role / Subtitle',
              defaultValue: iqacDefaults.about?.quote?.role,
            },
          ],
        },
      ],
    },

    /* 5. IQAC Composition & Governance Section */
    {
      name: 'composition',
      type: 'group',
      label: 'Composition & Governance Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'composition',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.composition?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.composition?.title,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue: iqacDefaults.composition?.description,
        },
        {
          name: 'members',
          type: 'array',
          label: 'Committee Members',
          fields: [
            {
              name: 'role',
              type: 'text',
              label: 'Committee Role (e.g. Chairperson, Coordinator)',
            },
            {
              name: 'name',
              type: 'text',
              label: 'Member Name',
            },
            {
              name: 'designation',
              type: 'text',
              label: 'Designation',
            },
            {
              name: 'department',
              type: 'text',
              label: 'Department / Organization',
            },
          ],
        },
      ],
    },

    /* 6. Audit Framework & Cycles Section */
    {
      name: 'auditFramework',
      type: 'group',
      label: 'Audit Framework & Cycles Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'auditFramework',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.auditFramework?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.auditFramework?.title,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue: iqacDefaults.auditFramework?.description,
        },
        {
          name: 'cards',
          type: 'array',
          label: 'Audit Cycles',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Cycle Title',
            },
            {
              name: 'subtitle',
              type: 'text',
              label: 'Cycle Subtitle',
            },
            {
              name: 'frequency',
              type: 'text',
              label: 'Audit Frequency',
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'points',
              type: 'array',
              label: 'Key Focus Points',
              fields: [
                {
                  name: 'point',
                  type: 'text',
                  label: 'Point',
                },
              ],
            },
          ],
        },
      ],
    },

    /* 7. IQAC Core Framework Section */
    {
      name: 'coreFramework',
      type: 'group',
      label: 'Core Framework Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'coreFramework',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.coreFramework?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.coreFramework?.title,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue: iqacDefaults.coreFramework?.description,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Framework Items',
          fields: [
            {
              name: 'number',
              type: 'text',
              label: 'Number (e.g. 01, 02)',
            },
            {
              name: 'title',
              type: 'text',
              label: 'Title',
            },
            {
              name: 'objective',
              type: 'textarea',
              label: 'Objective',
            },
            {
              name: 'scope',
              type: 'text',
              label: 'Scope',
            },
            {
              name: 'reviewFrequency',
              type: 'text',
              label: 'Review Frequency',
            },
            {
              name: 'linkText',
              type: 'text',
              label: 'Link Text',
            },
            {
              name: 'linkHref',
              type: 'text',
              label: 'Link URL',
            },
          ],
        },
      ],
    },

    /* 8. Faculty Engagement & Initiatives Section */
    {
      name: 'initiatives',
      type: 'group',
      label: 'Initiatives Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'initiatives',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.initiatives?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.initiatives?.title,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue: iqacDefaults.initiatives?.description,
        },
        {
          name: 'initiatives',
          type: 'array',
          label: 'Initiative Items',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Initiative Title',
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
            },
            {
              name: 'icon',
              type: 'text',
              label: 'Icon Name (e.g. FiBookOpen, FiAward, FiGlobe)',
            },
          ],
        },
      ],
    },

    /* 9. CTA & Documentation Section */
    {
      name: 'cta',
      type: 'group',
      label: 'CTA & Documentation Section',
      admin: {
        condition: (data, siblingData) =>
          !siblingData?.activeSection || siblingData?.activeSection === 'cta',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: iqacDefaults.cta?.eyebrow,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: iqacDefaults.cta?.title,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue: iqacDefaults.cta?.description,
        },
        {
          name: 'contactEmail',
          type: 'text',
          label: 'Official Contact Email',
          defaultValue: iqacDefaults.cta?.contactEmail,
        },
        {
          name: 'contactPhone',
          type: 'text',
          label: 'Official Phone',
          defaultValue: iqacDefaults.cta?.contactPhone,
        },
        {
          name: 'button',
          type: 'group',
          label: 'Primary Action Button',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Button Label',
              defaultValue: iqacDefaults.cta?.button?.label,
            },
            {
              name: 'href',
              type: 'text',
              label: 'Button Link',
              defaultValue: iqacDefaults.cta?.button?.href,
            },
          ],
        },
        {
          name: 'secondaryButton',
          type: 'group',
          label: 'Secondary Action Button',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Button Label',
              defaultValue: iqacDefaults.cta?.secondaryButton?.label,
            },
            {
              name: 'href',
              type: 'text',
              label: 'Button Link',
              defaultValue: iqacDefaults.cta?.secondaryButton?.href,
            },
          ],
        },
      ],
    },
  ],
}

