import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrEditor } from '../access'

export const ContactEnquiries: CollectionConfig = {
  slug: 'contact-enquiries',
  labels: {
    singular: 'Contact Enquiry',
    plural: 'Contact Enquiries',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'purpose', 'status', 'createdAt'],
    group: 'Inquiries & Grievances',
    description: 'Inbound admissions leads, prospective student queries, and general website contact enquiries.',
  },
  access: {
    admin: isAdminOrEditor,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    create: isAdminOrEditor,
    delete: isAdmin,
  },
  indexes: [
    { fields: ['status', 'createdAt'] },

  ],
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (!data) return data
        // Auto-stamp repliedAt date when status is marked resolved/closed
        if (data.status === 'resolved' && !data.repliedAt && !originalDoc?.repliedAt) {
          data.repliedAt = new Date().toISOString()
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'status',
      label: 'Follow-up Status',
      type: 'select',
      defaultValue: 'new',
      required: true,
      index: true,
      options: [
        { label: 'New / Unread', value: 'new' },
        { label: 'In Progress / Contacted', value: 'in_progress' },
        { label: 'Resolved / Closed', value: 'resolved' },
        { label: 'Spam / Archived', value: 'spam' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Triage state for this inquiry.',
      },
    },
    {
      name: 'assignedTo',
      label: 'Assigned Staff / Counselor',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
        description: 'Team member responsible for following up with this person.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Enquiry Details',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  label: 'Full Name',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '50%',
                    readOnly: true,
                  },
                },
                {
                  name: 'email',
                  label: 'Email Address',
                  type: 'email',
                  required: true,
                  index: true,
                  admin: {
                    width: '50%',
                    readOnly: true,
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  label: 'Phone Number',
                  type: 'text',
                  admin: {
                    width: '50%',
                    readOnly: true,
                  },
                },
                {
                  name: 'purpose',
                  label: 'Purpose / Subject',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '50%',
                    readOnly: true,
                  },
                },
              ],
            },
            {
              name: 'message',
              label: 'Message / Inquiry Content',
              type: 'textarea',
              required: true,
              admin: {
                readOnly: true,
                description: 'Original message submitted by the visitor.',
              },
            },
          ],
        },
        {
          label: 'Staff Follow-up & CRM Notes',
          fields: [
            {
              name: 'internalNotes',
              label: 'Internal Staff Notes',
              type: 'textarea',
              admin: {
                description: 'Record phone calls, counseling remarks, brochures shared, and next steps.',
              },
            },
            {
              name: 'repliedAt',
              label: 'Replied / Followed Up On',
              type: 'date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
                description: 'Timestamp when the response or callback was provided to the inquirer.',
              },
            },
          ],
        },
      ],
    },
  ],
}
