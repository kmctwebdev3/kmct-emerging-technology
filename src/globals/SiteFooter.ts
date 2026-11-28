import type { GlobalConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createLinkField } from '../lib/links/fields'
import { revalidateGlobalAfterChange } from '../hooks/revalidate'
import { TAGS } from '../lib/cache/tags'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

export const validateRequiredText = (maxLength: number, fieldName = 'Field') => {
  return (value: unknown) => {
    if (value === undefined || value === null || typeof value !== 'string') {
      return `${fieldName} is required.`
    }
    const trimmed = value.trim()
    if (trimmed === '') {
      return `${fieldName} is required.`
    }
    if (trimmed.length > maxLength) {
      return `${fieldName} cannot exceed ${maxLength} characters.`
    }
    return true
  }
}

export const validateOptionalText = (maxLength: number, fieldName = 'Field') => {
  return (value: unknown) => {
    if (value === undefined || value === null || typeof value !== 'string') {
      return true
    }
    const trimmed = value.trim()
    if (trimmed === '') {
      return true
    }
    if (trimmed.length > maxLength) {
      return `${fieldName} cannot exceed ${maxLength} characters.`
    }
    return true
  }
}

export const SiteFooter: GlobalConfig = {
  slug: 'site-footer',
  label: 'Site Footer',
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  admin: {
    group: 'System & Settings',
    description: 'Central source of truth for main website footer description, link groups, and legal links.',
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange(TAGS.siteFooter)],
  },
  fields: [
    {
      name: 'description',
      label: 'Footer Description',
      type: 'textarea',
      maxLength: CHARACTER_LIMITS.DESCRIPTION,
      validate: validateOptionalText(CHARACTER_LIMITS.DESCRIPTION, 'Description'),
      admin: {
        description: 'A short description about the organization displayed in the footer.',
        components: {
          Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
          Description: '/admin/components/CharCountDescription/CharCountDescription#FooterDescriptionCount',
        },
      },
    },
    {
      name: 'linkGroups',
      label: 'Link Groups',
      type: 'array',
      labels: {
        singular: 'Link Group',
        plural: 'Link Groups',
      },
      maxRows: 2,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#ArrayRowLabel',
        },
      },
      fields: [
        {
          name: 'title',
          label: 'Group Title',
          type: 'text',
          required: true,
          maxLength: CHARACTER_LIMITS.CARD_TITLE,
          validate: validateRequiredText(CHARACTER_LIMITS.CARD_TITLE, 'Group title'),
          admin: {
            description: 'The semantic title of the link group (e.g. "Useful Links").',
            components: {
              Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
              Description: '/admin/components/CharCountDescription/CharCountDescription#GroupTitleCount',
            },
          },
        },
        {
          name: 'links',
          label: 'Links',
          type: 'array',
          labels: {
            singular: 'Link',
            plural: 'Links',
          },
          maxRows: 12,
          admin: {
            initCollapsed: true,
            components: {
              RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#ChildRowLabel',
            },
          },
          fields: [
            {
              name: 'label',
              label: 'Link Label',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.BUTTON,
              validate: validateRequiredText(CHARACTER_LIMITS.BUTTON, 'Link label'),
              admin: {
                components: {
                  Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
                  Description: '/admin/components/CharCountDescription/CharCountDescription#FooterLinkLabelCount',
                },
              },
            },
            createLinkField({
              name: 'link',
              label: 'Link Destination',
              linkTypes: ['internal', 'external'],
            }),
          ],
        },
      ],
    },
    {
      name: 'legalLinks',
      label: 'Legal Links',
      type: 'array',
      labels: {
        singular: 'Legal Link',
        plural: 'Legal Links',
      },
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#ChildRowLabel',
        },
      },
      fields: [
        {
          name: 'label',
          label: 'Link Label',
          type: 'text',
          required: true,
          maxLength: CHARACTER_LIMITS.BUTTON,
          validate: validateRequiredText(CHARACTER_LIMITS.BUTTON, 'Legal link label'),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
              Description: '/admin/components/CharCountDescription/CharCountDescription#LegalLinkLabelCount',
            },
          },
        },
        createLinkField({
          name: 'link',
          label: 'Link Destination',
          linkTypes: ['internal', 'external'],
        }),
      ],
    },
    {
      name: 'copyright',
      label: 'Copyright Text',
      type: 'text',
      maxLength: 200,
      validate: validateOptionalText(200, 'Copyright text'),
      admin: {
        description: 'Copyright text. Use {year} for dynamic current year replacement.',
        components: {
          Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
          Description: '/admin/components/CharCountDescription/CharCountDescription#CopyrightCount',
        },
      },
    },
  ],
}
