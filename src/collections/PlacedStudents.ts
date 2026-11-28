import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const PlacedStudents: CollectionConfig = {
  slug: 'placed-students',
  labels: {
    singular: 'Placed Student',
    plural: 'Placed Students',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'package', 'department', 'batchYear', 'isFeatured', '_status'],
    group: 'Website & Academics',
    description: 'Student placement records, hiring companies, salary packages, and graduation batches.',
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
  hooks: {
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('placed-students')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('placed-students')],
  },
  fields: [
    {
      name: 'isFeatured',
      label: 'Feature on Landing Page Showcase',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Pin this student to the 8-item showcase grid on the main /placement page.',
      },
    },
    {
      name: 'order',
      label: 'Display Order Priority',
      type: 'number',
      // defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first in the showcase and directory (e.g. 1, 2, 3).',
      },
    },
    {
      name: 'batchYear',
      label: 'Batch Year',
      type: 'text',
      required: true,
      // defaultValue: '2025',
      admin: {
        position: 'sidebar',
        description: 'E.g. "2025" or "2024" (displays as "Batch 2025").',
      },
    },
    {
      name: 'name',
      label: 'Student Name',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "Rahul Nair", "Ananya Krishna"',
      },
    },
    {
      name: 'department',
      label: 'Degree & Department / Branch',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "B.Tech CSE", "B.Tech AI & DS", "B.Tech ECE", "B.Tech ME"',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'company',
          label: 'Company Name',
          type: 'text',
          required: true,
          admin: {
            width: '50%',
            description: 'E.g. "Microsoft", "Google", "Amazon", "TCS Digital", "Infosys"',
          },
        },
        {
          name: 'package',
          label: 'Salary Package (CTC)',
          type: 'text',
          required: true,
          admin: {
            width: '50%',
            description: 'E.g. "32 LPA", "28 LPA", "14 LPA"',
          },
        },
      ],
    },
    {
      name: 'studentPhoto',
      label: 'Student Portrait Photo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Official student photograph (recommended aspect ratio ~ 1:1 or 4:3).',
      },
    },
  ],
}
