import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isAdminOrEditor } from '../access'
import { slugify } from '../lib/slug/slugify'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    group: 'News & Media',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    livePreview: {
      url: ({ data }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/blog/${data.slug}`
      },
    },
  },
  labels: {
    singular: 'Blog Post',
    plural: 'Blog Posts',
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
    { fields: ['_status', 'publishedAt'] },
    { fields: ['category', '_status'] },
  ],
  hooks: {
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('posts')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('posts')],
    beforeChange: [
      ({ data, req, operation, originalDoc }) => {
        // Automatically set publishedAt when moving to published status if it's empty
        if (data._status === 'published' && !data.publishedAt) {
          data.publishedAt = new Date().toISOString()
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Post Title',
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
      name: 'category',
      label: 'Category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      index: true,
      filterOptions: () => {
        return {
          contentTypes: { contains: 'blog' },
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
      name: 'publishedAt',
      label: 'Published Date',
      type: 'date',
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-fills on publish, but you can override it here.',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'slug',
      label: 'Post Slug',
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
        description: 'A short summary for the blog listing card (Max 120 chars).',
        components: {
          Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
        },
      },
    },
    {
      name: 'relatedPosts',
      label: 'Related Research (Posts)',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 3,
      filterOptions: ({ id }) => {
        return id ? { id: { not_equals: id } } : true
      },
      admin: {
        position: 'sidebar',
        description: 'Manually select related posts. If left empty, recent posts in the same category will be shown.',
      },
    },
    {
      name: 'content',
      label: 'Post Body',
      type: 'richText',
      editor: lexicalEditor({}),
      required: true,
    },
    {
      name: 'quote',
      label: 'Optional Callout / Quote Box',
      type: 'group',
      admin: {
        description: 'Optional highlight or takeaway box displayed at the bottom of the article.',
      },
      fields: [
        {
          name: 'title',
          label: 'Label / Heading',
          type: 'text',
          maxLength: CHARACTER_LIMITS.TITLE,
          admin: {
            placeholder: 'e.g., REMEMBER (defaults to REMEMBER if empty)',
            components: {
              Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
            },
          },
        },
        {
          name: 'text',
          label: 'Quote / Takeaway Content',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          admin: {
            placeholder: 'Enter quote or takeaway message...',
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
          },
        },
      ],
    },
  ],
}

