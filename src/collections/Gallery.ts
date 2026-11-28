import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { slugify } from '../lib/slug/slugify'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  labels: {
    singular: 'Gallery Album',
    plural: 'Gallery Albums',
  },
  admin: {
    group: 'News & Media',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status'],
  },
  versions: {
    drafts: true,
    maxPerDoc: 3,
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  hooks: {
    afterChange: [createTrackChangedMediaHook('gallery')],
    afterDelete: [createTrackDeletedMediaHook('gallery')],
  },
  fields: [
    {
      name: 'title',
      label: 'Album Title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title if left empty.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (value && typeof value === 'string' && value.trim()) {
              return slugify(value)
            }
            if (data?.title && typeof data.title === 'string' && data.title.trim()) {
              return slugify(data.title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'coverImage',
      label: 'Album Cover Image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Main thumbnail image displayed on the gallery album card.',
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'relationship',
      relationTo: 'categories',
      required: false,
      filterOptions: () => {
        return {
          contentTypes: { contains: 'gallery' },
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
      name: 'images',
      label: 'Album Photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: {
        description: 'Select or drag-and-drop all photos belonging to this album.',
      },
    },
    {
      name: 'image',
      label: 'Legacy Single Image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: () => false,
      },
    },
  ],
}
