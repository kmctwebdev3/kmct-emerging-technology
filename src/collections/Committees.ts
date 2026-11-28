import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Committees: CollectionConfig = {
  slug: 'committees',
  labels: {
    singular: 'Committee / Cell',
    plural: 'Committees & Cells',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'coordinatorName', 'order', '_status'],
    group: 'Website & Academics',
    description: 'Statutory committees, academic cells, student councils, and institutional governance bodies.',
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
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('committees')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('committees')],
  },
  fields: [
    {
      name: 'title',
      label: 'Committee / Cell Title',
      type: 'text',
      required: true,
      admin: {
        description: 'E.g. "Internal Quality Assurance Cell (IQAC)", "Anti-Ragging Committee", "SC/ST Committee"',
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      required: true,
      defaultValue: 'statutory',
      options: [
        { label: 'Statutory Committees', value: 'statutory' },
        { label: 'Academic & Quality', value: 'academic' },
        { label: 'Student Welfare & Services', value: 'welfare' },
        { label: 'Research & Innovation', value: 'research' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Category for live filter pills and tab navigation.',
      },
    },
    {
      name: 'order',
      label: 'Display Order Priority',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first in the directory (e.g. 1, 2, 3).',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'coordinatorLabel',
          label: 'Coordinator Role Label',
          type: 'text',
          defaultValue: 'COORDINATOR',
          admin: {
            width: '50%',
            description: 'Role title, e.g. "COORDINATOR", "CONVENOR", "NODAL OFFICER", "HEAD"',
          },
        },
        {
          name: 'coordinatorName',
          label: 'Coordinator Full Name',
          type: 'text',
          required: true,
          admin: {
            width: '50%',
            description: 'Full name with title, e.g. "Dr. S. Ramesh", "Prof. Sunitha M"',
          },
        },
      ],
    },
    {
      name: 'coordinatorDesignation',
      label: 'Coordinator Designation & Department',
      type: 'text',
      admin: {
        description: 'Departmental title, e.g. "Professor & Head, ECE", "Associate Professor, CSE"',
      },
    },
    {
      name: 'modalEyebrow',
      label: 'Modal Eyebrow Tag',
      type: 'text',
      defaultValue: '• GOVERNANCE & LEADERSHIP',
      admin: {
        description: 'Small category tag displayed at the top of the popup modal.',
      },
    },
    {
      name: 'modalTitle',
      label: 'Modal Heading',
      type: 'text',
      defaultValue: 'Key Committee Members',
      admin: {
        description: 'Main heading for the popup roster modal.',
      },
    },
    {
      name: 'modalDescription',
      label: 'Modal Description / Scope',
      type: 'textarea',
      admin: {
        description: 'Brief overview of this committee’s mandate, goals, and responsibilities.',
      },
    },
    {
      name: 'members',
      label: 'Committee Members (Table Rows)',
      type: 'array',
      labels: {
        singular: 'Member',
        plural: 'Members',
      },
      admin: {
        initCollapsed: true,
        description: 'Add individual committee members to populate the modal table roster.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'name',
              label: 'Member Full Name',
              type: 'text',
              required: true,
              admin: {
                width: '50%',
                description: 'E.g. "Dr. Abdul Gafur", "Prof. Sunitha M"',
              },
            },
            {
              name: 'designation',
              label: 'Role / Designation',
              type: 'text',
              required: true,
              admin: {
                width: '50%',
                description: 'E.g. "Chairman / Principal", "Member Secretary", "External Expert"',
              },
            },
          ],
        },
      ],
    },
  ],
}
