import type { GroupField } from 'payload'

export const validateAbsoluteUrl = (value: unknown) => {
  if (value === undefined || value === null || value === '') return true
  if (typeof value !== 'string') return 'Enter a valid absolute URL beginning with https://.'
  const trimmed = value.trim()
  if (trimmed === '') return 'Enter a valid absolute URL beginning with https://.'
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return 'Enter a valid absolute URL beginning with https://.'
    }
    return true
  } catch (_e) {
    return 'Enter a valid absolute URL beginning with https://.'
  }
}

export type LinkTypeOption = 'internal' | 'external' | 'phone' | 'email' | 'whatsapp' | 'media'

interface CreateLinkFieldOptions {
  name?: string
  label?: string
  adminDescription?: string
  linkTypes?: LinkTypeOption[]
  required?: boolean
}

const ALL_LINK_OPTIONS: Array<{ label: string; value: LinkTypeOption }> = [
  { label: 'Internal Page', value: 'internal' },
  { label: 'Media / PDF Document', value: 'media' },
  { label: 'External URL', value: 'external' },
  { label: 'Phone Number', value: 'phone' },
  { label: 'Email Address', value: 'email' },
  { label: 'WhatsApp', value: 'whatsapp' },
]

export function createLinkField(options?: CreateLinkFieldOptions): GroupField {
  const name = options?.name || 'link'
  const label = options?.label || 'Link'
  const allowedTypes = options?.linkTypes || ['internal', 'media', 'external', 'phone', 'email', 'whatsapp']
  const isRequired = options?.required ?? true

  const selectOptions = ALL_LINK_OPTIONS.filter((opt) => allowedTypes.includes(opt.value))
  const defaultValue = selectOptions.length > 0 ? selectOptions[0].value : 'internal'

  return {
    name,
    label,
    type: 'group',
    admin: {
      description: options?.adminDescription,
    },
    fields: [
      {
        name: 'type',
        label: 'Link Destination Type',
        type: 'select',
        defaultValue,
        options: selectOptions,
      },
      {
        name: 'page',
        label: 'Internal Page',
        type: 'relationship',
        relationTo: 'pages',
        validate: (value: unknown, { siblingData }: any) => {
          if (!isRequired) return true
          if (siblingData?.type === 'internal') {
            if (!value) return 'Please select a page.'
            if (typeof value === 'string' && value.trim() === '') return 'Please select a page.'
            if (typeof value === 'object' && 'id' in (value as any) && !(value as any).id) {
              return 'Please select a page.'
            }
          }
          return true
        },
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'internal',
          description: 'Select an internal website page.',
        },
      },
      {
        name: 'media',
        label: 'Media / PDF Document',
        type: 'upload',
        relationTo: 'media',
        validate: (value: unknown, { siblingData }: any) => {
          if (!isRequired) return true
          if (siblingData?.type === 'media') {
            if (!value) return 'Please select a media file / PDF document.'
            if (typeof value === 'string' && value.trim() === '') return 'Please select a media file / PDF document.'
            if (typeof value === 'object' && 'id' in (value as any) && !(value as any).id) {
              return 'Please select a media file / PDF document.'
            }
          }
          return true
        },
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'media',
          description: 'Select an uploaded PDF document or file from the Media Library.',
        },
      },
      {
        name: 'url',
        label: 'External URL',
        type: 'text',
        validate: (value: unknown, { siblingData }: any) => {
          if (!isRequired) return true
          if (siblingData?.type === 'external') {
            if (!value || typeof value !== 'string' || value.trim() === '') {
              return 'Enter a valid absolute URL beginning with https://.'
            }
            return validateAbsoluteUrl(value)
          }
          return true
        },
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'external',
          description: 'Full external URL (e.g. https://example.com).',
        },
      },
      {
        name: 'phone',
        label: 'Phone Number',
        type: 'text',
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'phone',
          description: 'Phone number for tel: link (e.g. +919876543210).',
        },
      },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'email',
          description: 'Email address for mailto: link.',
        },
      },
      {
        name: 'whatsapp',
        label: 'WhatsApp Phone Number',
        type: 'text',
        admin: {
          condition: (_data, siblingData) => siblingData?.type === 'whatsapp',
          description: 'WhatsApp phone number with country code (e.g. +919876543210).',
        },
      },
      {
        name: 'newTab',
        label: 'Open link in new tab',
        type: 'checkbox',
        defaultValue: false,
        admin: {
          condition: (_data, siblingData) =>
            siblingData?.type === 'internal' || siblingData?.type === 'external' || siblingData?.type === 'media',
        },
      },
    ],
  }
}
