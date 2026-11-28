import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Downloads: CollectionConfig = {
  slug: 'downloads',
  labels: {
    singular: 'Downloadable File',
    plural: 'Downloads',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishDate', 'order', '_status'],
    group: 'Website & Academics',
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
    { fields: ['category', 'order'] },
  ],
  hooks: {
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('downloads')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('downloads')],
  },
  fields: [
    {
      name: 'title',
      label: 'Document / File Title',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "Academic Calendar 2024-25" or "B.Tech Syllabus & Regulations"',
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'relationship',
      relationTo: 'categories',
      index: true,
      required: true,
      filterOptions: () => {
        return {
          contentTypes: { contains: 'downloads' },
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
        description: 'Select the category this download belongs to (tagged with "downloads").',
      },
    },
    {
      name: 'file',
      label: 'File / Document',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Upload PDF, DOCX, XLSX, or archive document.',
      },
    },
    {
      name: 'description',
      label: 'Description / Notes (Optional)',
      type: 'textarea',
      admin: {
        description: 'Brief details or instructions about this document.',
      },
    },
    {
      name: 'publishDate',
      label: 'Publication / Effective Date',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        description: 'Displayed alongside the download link.',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'yyyy-MM-dd',
        },
      },
    },
    {
      name: 'order',
      label: 'Display Order',
      type: 'number',
      defaultValue: 0,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first (e.g. 1, 2, 3).',
      },
    },
    {
      name: 'isFeatured',
      label: 'Pin to Top (Featured)',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Check to highlight this download at the top of the category list.',
      },
    },
  ],
}
