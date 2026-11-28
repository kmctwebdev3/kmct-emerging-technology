import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { validateDepartment } from '../lib/departments/validateDepartment'

export const Faculty: CollectionConfig = {
  slug: 'faculty',
  labels: {
    singular: 'Faculty Member',
    plural: 'Faculty Directory',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'designation', 'department', 'order', '_status'],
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
    { fields: ['department', '_status', 'order'] },

  ],
  hooks: {
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('faculty')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('faculty')],
  },
  fields: [
    {
      name: 'name',
      label: 'Full Name (with Title)',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "Dr. Abdul Gafur" or "Prof. Sunitha M"',
      },
    },
    {
      name: 'designation',
      label: 'Designation / Role',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "Professor & Head of Department", "Associate Professor", "Assistant Professor"',
      },
    },
    {
      name: 'department',
      label: 'Department',
      type: 'relationship',
      relationTo: 'pages',
      required: true,
      index: true,
      validate: validateDepartment({ required: true }),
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
        description: 'Select the Department this faculty member belongs to.',
      },
    },
    {
      name: 'image',
      label: 'Profile / Portrait Photo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Official portrait photo (aspect ratio ~ 3:4 or 1:1 recommended).',
      },
    },
    {
      name: 'email',
      label: 'Official Email Address',
      type: 'email',
      admin: {
        description: 'E.g. "hod.cse@kmct.edu.in"',
      },
    },
    {
      name: 'specialization',
      label: 'Area of Specialization / Research',
      type: 'text',
      admin: {
        description: 'E.g. "Artificial Intelligence, Deep Learning, Cloud Computing"',
      },
    },
    {
      name: 'profilePdf',
      label: 'Profile / CV Document (PDF)',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Upload the faculty profile or CV PDF document to view on click.',
      },
    },
    {
      name: 'order',
      label: 'Display Order Priority',
      type: 'number',
      defaultValue: 0,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first within the department (e.g. HOD = 1).',
      },
    },
  ],
}
