import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { slugify } from '../lib/slug/slugify'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    group: 'News & Media',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  fields: [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      required: true,
    },
    {
      name: 'contentTypes',
      label: 'Content Types (Where this category applies)',
      type: 'select',
      hasMany: true,
      index: true,
      defaultValue: [],
      options: [
        { label: 'Blog', value: 'blog' },
        { label: 'Gallery', value: 'gallery' },
        { label: 'News and Events', value: 'news-and-events' },
        { label: 'Downloads', value: 'downloads' },
        { label: 'Faculty (Departments)', value: 'faculty' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Select which content collections this category should appear in.',
      },
      required: true,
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
  ],
}
