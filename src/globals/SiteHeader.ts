import type { GlobalConfig, TextField } from 'payload'
import { isAdminOrEditor } from '../access'
import { createLinkField } from '../lib/links/fields'
import { revalidateGlobalAfterChange } from '../hooks/revalidate'
import { TAGS } from '../lib/cache/tags'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

export const validateNavLabel = (value: unknown, maxLength: number = CHARACTER_LIMITS.BUTTON) => {
  if (value === undefined || value === null || typeof value !== 'string') {
    return 'Label is required.'
  }
  const trimmed = value.trim()
  if (trimmed === '') {
    return 'Label is required.'
  }
  if (trimmed.length > maxLength) {
    return `Label cannot exceed ${maxLength} characters.`
  }
  return true
}

export function createNavigationLabelField(options?: {
  name?: string
  label?: string
  adminDescription?: string
  adminComponentDescription?: string
  required?: boolean
  maxLength?: number
}): TextField {
  const isReq = options?.required ?? true
  const maxLen = options?.maxLength ?? CHARACTER_LIMITS.BUTTON
  return {
    name: options?.name || 'label',
    label: options?.label || 'Navigation Label',
    type: 'text',
    maxLength: maxLen,
    required: isReq,
    validate: (value: unknown) => {
      if (!isReq) {
        if (value === undefined || value === null || value === '') return true
        if (typeof value === 'string' && value.trim() === '') return true
        if (typeof value === 'string' && value.trim().length > maxLen) {
          return `Label cannot exceed ${maxLen} characters.`
        }
        return true
      }
      return validateNavLabel(value, maxLen)
    },
    admin: {
      description: options?.adminDescription || 'Text displayed in the header navigation (e.g. "About Us").',
      components: {
        Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
        ...(options?.adminComponentDescription
          ? { Description: options.adminComponentDescription }
          : {}),
      },
    },
  }
}

export const SiteHeader: GlobalConfig = {
  slug: 'site-header',
  label: 'Site Header',
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  admin: {
    group: 'System & Settings',
    description: 'Central source of truth for main website header navigation, submenus, and primary action button.',
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange(TAGS.siteHeader)],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top Bar Utilities',
          fields: [
            {
              name: 'utilityLinks',
              label: 'Top Utility Links',
              type: 'array',
              labels: {
                singular: 'Utility Link',
                plural: 'Utility Links',
              },
              minRows: 0,
              maxRows: 5,
              admin: {
                description: 'Quick utility links displayed in the top header bar (e.g. Downloads, Grievance, Mandatory Disclosure). Maximum 5 links.',
                initCollapsed: true,
              },
              fields: [
                createNavigationLabelField({
                  name: 'label',
                  label: 'Link Label',
                  adminDescription: 'Text displayed for the utility link.',
                  required: true,
                  maxLength: CHARACTER_LIMITS.BUTTON,
                }),
                createLinkField({
                  name: 'link',
                  label: 'Link Destination',
                  adminDescription: 'Target destination for the utility link (Page, PDF Document, or External URL).',
                  linkTypes: ['internal', 'media', 'external'],
                }),
              ],
            },
            {
              name: 'accreditationBadge',
              label: 'Accreditation Badge',
              type: 'group',
              admin: {
                description: 'Institutional accreditation badge displayed on the right side of the top header bar.',
              },
              fields: [
                {
                  name: 'enabled',
                  label: 'Display Accreditation Badge',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'title',
                  label: 'Badge Title',
                  type: 'text',
                  defaultValue: 'ISO 9001:2015',
                  maxLength: CHARACTER_LIMITS.CARD_TITLE,
                  admin: {
                    description: 'Primary badge heading (e.g. "ISO 9001:2015" or "NAAC A+").',
                    components: {
                      Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
                    },
                  },
                },
                {
                  name: 'subtitle',
                  label: 'Badge Subtitle',
                  type: 'text',
                  defaultValue: 'Accredited',
                  maxLength: CHARACTER_LIMITS.SUBTITLE,
                  admin: {
                    description: 'Secondary badge subtext (e.g. "Accredited").',
                    components: {
                      Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
                    },
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navigation',
              label: 'Header Navigation Items',
              type: 'array',
              labels: {
                singular: 'Navigation Item',
                plural: 'Navigation Items',
              },
              maxRows: 12,
              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#ArrayRowLabel',
                  Description: '/admin/components/NavigationDescription/NavigationDescription#NavigationDescription',
                },
              },
              fields: [
                createNavigationLabelField({
                  name: 'label',
                  label: 'Navigation Label',
                  adminDescription: 'Text displayed in the header navigation (e.g. "About Us", "Partnership", "Programs").',
                  adminComponentDescription: '/admin/components/CharCountDescription/CharCountDescription#NavLabelCount',
                  required: true,
                  maxLength: CHARACTER_LIMITS.BUTTON,
                }),
                createLinkField({
                  name: 'link',
                  label: 'Navigation Link Destination (Optional)',
                  adminDescription: 'Optional destination link for this navigation item (leave unconfigured for group header).',
                  linkTypes: ['internal', 'external'],
                  required: false,
                }),
                {
                  name: 'children',
                  label: 'Submenu Children (Optional)',
                  type: 'array',
                  labels: {
                    singular: 'Child Item',
                    plural: 'Child Items',
                  },
                  maxRows: 12,
                  admin: {
                    initCollapsed: true,
                    components: {
                      RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#ChildRowLabel',
                    },
                    description: 'Optional 1-level dropdown menu items. (Recommended max: 6)',
                  },
                  fields: [
                    createNavigationLabelField({
                      name: 'label',
                      label: 'Child Label',
                      adminDescription: 'Text displayed in the dropdown menu (e.g. "Industry Partners").',
                      adminComponentDescription: '/admin/components/CharCountDescription/CharCountDescription#ChildLabelCount',
                      required: true,
                      maxLength: CHARACTER_LIMITS.CARD_TITLE,
                    }),
                    createLinkField({
                      name: 'link',
                      label: 'Child Link Destination (Optional)',
                      adminDescription: 'Target destination for this dropdown item (leave empty if item only opens a flyout submenu).',
                      linkTypes: ['internal', 'external'],
                      required: false,
                    }),
                    {
                      name: 'children',
                      label: 'Flyout Submenu Items (Optional)',
                      type: 'array',
                      labels: {
                        singular: 'Flyout Item',
                        plural: 'Flyout Items',
                      },
                      maxRows: 12,
                      admin: {
                        initCollapsed: true,
                        components: {
                          RowLabel: '/admin/components/ArrayRowLabel/ArrayRowLabel#SubChildRowLabel',
                        },
                        description: 'Optional 2nd-level flyout menu items (e.g. "B.Tech", "BCA", "BBA" under "UG Courses").',
                      },
                      fields: [
                        createNavigationLabelField({
                          name: 'label',
                          label: 'Flyout Item Label',
                          adminDescription: 'Text displayed in the flyout menu (e.g. "B.Tech", "Diploma in CSE").',
                          required: true,
                          maxLength: CHARACTER_LIMITS.CARD_TITLE,
                        }),
                        createLinkField({
                          name: 'link',
                          label: 'Flyout Link Destination',
                          adminDescription: 'Target destination for this flyout item.',
                          linkTypes: ['internal', 'external'],
                          required: false,
                        }),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Primary CTA',
          fields: [
            {
              name: 'primaryCTA',
              label: 'Primary Header CTA Button',
              type: 'group',
              validate: (value: any) => {
                if (!value) return true
                const rawLabel = value.label
                const hasLabel = typeof rawLabel === 'string' && rawLabel.trim().length > 0
                const link = value.link
                const linkType = link?.type
                const hasPage = Boolean(link?.page)
                const hasUrl = typeof link?.url === 'string' && link.url.trim().length > 0
                const hasLinkDest = linkType === 'internal' ? hasPage : linkType === 'external' ? hasUrl : false
                const hasAnyFieldConfigured = hasLabel || Boolean(linkType && (hasPage || hasUrl || link?.url))

                if (!hasAnyFieldConfigured) {
                  return true
                }
                if (!hasLabel) {
                  return 'Button label is required when Primary CTA is configured.'
                }
                if (!hasLinkDest) {
                  return 'A valid link destination is required when Primary CTA is configured.'
                }
                return true
              },
              admin: {
                description: 'Optional primary action button displayed on the right side of the header (e.g. "Apply Now").',
              },
              fields: [
                createNavigationLabelField({
                  name: 'label',
                  label: 'Button Label',
                  adminDescription: 'Text displayed on button (e.g. "Apply Now").',
                  adminComponentDescription: '/admin/components/CharCountDescription/CharCountDescription#CtaLabelCount',
                  required: false,
                  maxLength: CHARACTER_LIMITS.BUTTON,
                }),
                createLinkField({
                  name: 'link',
                  label: 'CTA Destination',
                  adminDescription: 'Target destination for the primary action button.',
                  linkTypes: ['internal', 'external'],
                }),
              ],
            },
          ],
        },
      ],
    },
  ],
}
