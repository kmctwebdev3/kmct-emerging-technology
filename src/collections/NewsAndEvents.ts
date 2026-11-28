import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isAdminOrEditor } from '../access'
import { slugify } from '../lib/slug/slugify'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { validateDepartment } from '../lib/departments/validateDepartment'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

export const NewsAndEvents: CollectionConfig = {
  slug: 'news-and-events',
  labels: {
    singular: 'News & Event',
    plural: 'News & Events',
  },
  admin: {
    group: 'News & Media',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'targetPages', 'date', '_status'],
    livePreview: {
      url: ({ data }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/news-and-events/${data.slug}`
      },
    },
  },
  versions: {
    drafts: true,
    maxPerDoc: 5,
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  indexes: [
    { fields: ['type', '_status', 'date'] },
    { fields: ['category', '_status', 'date'] },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Automatically sync legacy department relation into targetPages if set
        if (data?.department) {
          const deptId =
            typeof data.department === 'object' && data.department !== null
              ? (data.department as any).id || (data.department as any).value || data.department
              : data.department

          if (deptId) {
            const currentPages = Array.isArray(data.targetPages) ? [...data.targetPages] : []
            const exists = currentPages.some((p: any) => {
              const id = typeof p === 'object' && p !== null ? p.id || p.value || p : p
              return String(id) === String(deptId)
            })
            if (!exists) {
              currentPages.push(deptId)
              data.targetPages = currentPages
            }
          }
        }
        return data
      },
    ],
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('news-and-events')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('news-and-events')],
  },
  fields: [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      required: true,
      maxLength: CHARACTER_LIMITS.TITLE,
      admin: {
        components: {
          Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
        },
      },
    },
    {
      name: 'subtitle',
      label: 'Subtitle / Tagline',
      type: 'text',
      maxLength: CHARACTER_LIMITS.SUBTITLE,
      admin: {
        placeholder: 'e.g. A space to learn, grow and explore',
        components: {
          Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
        },
      },
    },
    {
      name: 'type',
      label: 'Type',
      type: 'select',
      index: true,
      options: [
        { label: 'News Article', value: 'news' },
        { label: 'Event', value: 'event' },
      ],
      defaultValue: 'news',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'date',
      label: 'Date (Publish Date for News, Event Date for Events)',
      type: 'date',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'relationship',
      relationTo: 'categories',
      index: true,
      filterOptions: () => {
        return {
          contentTypes: { contains: 'news-and-events' },
        }
      },
      hooks: {
        beforeValidate: [
          ({ value }) => {
            if (typeof value === 'object' && value !== null) {
              return (value as any).value || (value as any).id || value
            }
            return value
          },
        ],
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'targetPages',
      label: 'Target Pages / Placements',
      type: 'relationship',
      relationTo: 'pages',
      hasMany: true,
      index: true,
      filterOptions: () => {
        return {
          template: {
            in: [
              'department',
              'alumni',
              'iic',
              'iedc',
              'placement',
              'nss',
            ],
          },
        }
      },
      hooks: {
        beforeValidate: [
          ({ value }) => {
            if (Array.isArray(value)) {
              return value.map((item) => {
                if (typeof item === 'object' && item !== null) {
                  return (item as any).value || (item as any).id || item
                }
                return item
              })
            }
            if (typeof value === 'object' && value !== null) {
              return [(value as any).value || (value as any).id || value]
            }
            return value
          },
        ],
      },
      admin: {
        position: 'sidebar',
        description:
          'Select the specific page(s) where this news/event should be featured (Department, Alumni, IIC, IEDC, or Placement).',
      },
    },
    {
      name: 'isCollegeWide',
      label: 'Feature College-Wide',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description:
          'When checked, this article/event is included in the main college News & Events portal.',
      },
    },
    {
      name: 'department',
      label: 'Department (Legacy)',
      type: 'relationship',
      relationTo: 'pages',
      validate: validateDepartment({ required: false }),
      filterOptions: () => {
        return {
          template: { equals: 'department' },
        }
      },
      hooks: {
        beforeValidate: [
          ({ value }) => {
            if (typeof value === 'object' && value !== null) {
              return (value as any).value || (value as any).id || value
            }
            return value
          },
        ],
      },
      admin: {
        position: 'sidebar',
        description:
          'Legacy single department link. Note: Prefer using "Target Pages" above.',
      },
    },
    {
      name: 'location',
      label: 'Event Location',
      type: 'text',
      admin: {
        position: 'sidebar',
        placeholder: 'e.g. College Auditorium',
        condition: (data, siblingData) => {
          return siblingData?.type === 'event'
        },
      },
    },
    {
      name: 'eventTime',
      label: 'Event Time / Duration',
      type: 'text',
      admin: {
        position: 'sidebar',
        placeholder: 'e.g. 10:00 AM - 1:00 PM or 12:00 PM',
        condition: (data, siblingData) => {
          return siblingData?.type === 'event'
        },
      },
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title if left empty.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (value && typeof value === 'string') {
              return slugify(value)
            }
            if (data?.title && typeof data.title === 'string') {
              return slugify(data.title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'coverImage',
      label: 'Cover Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'excerpt',
      label: 'Excerpt',
      type: 'textarea',
      required: true,
      maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
      admin: {
        description: 'A short summary for the listing card (Max 120 chars).',
        components: {
          Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
        },
      },
    },
    {
      name: 'description',
      label: 'Event Overview / Description',
      type: 'textarea',
      maxLength: CHARACTER_LIMITS.DESCRIPTION,
      admin: {
        description: 'Clean concise overview text shown in "About The Event" (Max 250 chars).',
        components: {
          Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
        },
      },
    },
    {
      name: 'content',
      label: 'Body Content (Optional for Events, Full Rich Text for News)',
      type: 'richText',
      editor: lexicalEditor({}),
      required: false,
    },
    {
      name: 'readingTime',
      label: 'Reading Time (Minutes)',
      type: 'number',
      admin: {
        position: 'sidebar',
        description: 'Estimated reading time. Defaults to 3 if left empty.',
      },
    },
    {
      name: 'eventHighlights',
      label: 'Event Highlights Gallery (Max 3 Images)',
      type: 'array',
      maxRows: 3,
      fields: [
        {
          name: 'image',
          label: 'Highlight Image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          label: 'Caption / Label',
          type: 'text',
          maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
          admin: {
            placeholder: 'e.g. Keynote Session or Event',
            components: {
              Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
            },
          },
        },
      ],
      admin: {
        description: 'Up to 3 photos displayed in the "CAPTURED" section.',
      },
    },
  ],
}
