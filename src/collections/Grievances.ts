import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrEditor } from '../access'

export const Grievances: CollectionConfig = {
  slug: 'grievances',
  labels: {
    singular: 'Grievance',
    plural: 'Grievances',
  },
  admin: {
    useAsTitle: 'referenceNumber',
    defaultColumns: ['referenceNumber', 'name', 'department', 'status', 'priority', 'createdAt'],
    group: 'Inquiries & Grievances',
    description: 'Statutory Student, Faculty, and Campus Life Grievance Records.',
  },
  access: {
    admin: isAdmin,
    create: isAdmin,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  indexes: [
    { fields: ['status', 'createdAt'] },
    { fields: ['department', 'status'] },
  ],
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (!data) return data
        // Auto-stamp resolution date when status is resolved
        if (data.status === 'resolved' && !data.resolvedAt && !originalDoc?.resolvedAt) {
          data.resolvedAt = new Date().toISOString()
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'referenceNumber',
      label: 'Ticket Reference Number',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      defaultValue: () => {
        const year = new Date().getFullYear()
        const randomDigits = Math.floor(1000 + Math.random() * 9000)
        return `GRV-${year}-${randomDigits}`
      },
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'System-generated unique grievance tracking identifier (e.g., GRV-2026-1234).',
      },
    },

    {
      name: 'status',
      label: 'Resolution Status',
      type: 'select',
      defaultValue: 'submitted',
      required: true,
      index: true,
      options: [
        { label: 'Submitted (New)', value: 'submitted' },
        { label: 'Under Review', value: 'under_review' },
        { label: 'Action in Progress', value: 'action_taken' },
        { label: 'Resolved', value: 'resolved' },
        { label: 'Dismissed / Rejected', value: 'dismissed' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Current lifecycle state of the grievance.',
      },
    },
    {
      name: 'priority',
      label: 'Priority Level',
      type: 'select',
      defaultValue: 'normal',
      required: true,
      options: [
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent' },
        { label: 'Critical (Ragging / POSH)', value: 'critical' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Complainant Details',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  label: 'Complainant Name',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', readOnly: true },
                },
                {
                  name: 'rollOrEmpId',
                  label: 'Roll No / Register No / Employee ID',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', readOnly: true },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  label: 'Email Address',
                  type: 'email',
                  admin: { width: '50%', readOnly: true },
                },
                {
                  name: 'isConfidential',
                  label: 'Confidentiality Requested',
                  type: 'checkbox',
                  defaultValue: true,
                  admin: { width: '50%', readOnly: true },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'department',
                  label: 'Department',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', readOnly: true },
                },
                {
                  name: 'course',
                  label: 'Program / Course',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', readOnly: true },
                },
              ],
            },
          ],
        },
        {
          label: 'Grievance & Cells',
          fields: [
            {
              name: 'selectedCells',
              label: 'Selected Grievance Cells',
              type: 'select',
              hasMany: true,
              required: true,
              admin: { readOnly: true },
              options: [
                { label: 'Student Grievance Cell', value: 'student-grievance' },
                { label: 'Internal Complaints Committee (ICC)', value: 'women-icc' },
                { label: 'SC / ST Cell', value: 'sc-st-cell' },
                { label: 'Anti-Ragging Committee', value: 'anti-ragging' },
                { label: 'Examination Grievance Cell', value: 'exam-grievance' },
                { label: 'General / Administration', value: 'general-admin' },
              ],
            },
            {
              name: 'cellLabels',
              label: 'Assigned Cell Names (Display)',
              type: 'text',
              hasMany: true,
              admin: {
                readOnly: true,
                description: 'Human-readable names of the grievance committees notified.',
              },
            },
            {
              name: 'complaint',
              label: 'Full Complaint Statement',
              type: 'textarea',
              required: true,
              admin: { readOnly: true },
            },
          ],
        },
        {
          label: 'Resolution & Action Taken',
          fields: [
            {
              name: 'internalNotes',
              label: 'Committee Internal Notes (Strictly Confidential)',
              type: 'textarea',
              admin: {
                description: 'Internal hearing notes, committee member observations, and evidence review records.',
              },
            },
            {
              name: 'actionTaken',
              label: 'Action Taken / Redressal Summary',
              type: 'textarea',
              validate: (val: unknown, { siblingData, doc }: any) => {
                const currentStatus = siblingData?.status || doc?.status
                if (currentStatus === 'resolved') {
                  if (!val || typeof val !== 'string' || val.trim().length === 0) {
                    return 'Compliance Error: An official "Action Taken / Redressal Summary" must be documented before marking a grievance as Resolved.'
                  }
                }
                if (currentStatus === 'dismissed') {
                  if (!val || typeof val !== 'string' || val.trim().length === 0) {
                    return 'Compliance Error: An official reason for dismissal must be documented before marking a grievance as Dismissed.'
                  }
                }
                return true
              },
              admin: {
                description: 'Official findings and actions taken by the college grievance committee.',
              },
            },
            {
              name: 'resolvedAt',
              label: 'Resolution Date',
              type: 'date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
