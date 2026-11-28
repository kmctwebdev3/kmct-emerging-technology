import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminFieldAccess, isAdminOrEditor, adminOrSelf } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'User Account',
    plural: 'User Accounts',
  },
  admin: {
    group: 'System & Settings',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role', 'createdAt'],
  },
  auth: {
    maxLoginAttempts: 5, // Lock out after 5 failed attempts
    lockTime: 600 * 1000, // Lock out for 10 minutes (in milliseconds)
  },
  access: {
    // Both Admin and Editor can log into Payload Admin UI
    admin: isAdminOrEditor,
    // Only Admin can create users
    create: isAdmin,
    // Admin can read all users; Editor can only read their own user record; Public cannot read
    read: adminOrSelf,
    // Admin can update any user; Editor can update their own record; Public cannot update
    update: adminOrSelf,
    // Only Admin can delete users
    delete: isAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      validate: (val: unknown) => {
        if (!val || typeof val !== 'string' || val.trim().length === 0) {
          return 'Name is required and cannot be empty or whitespace only.'
        }
        return true
      },
      hooks: {
        beforeValidate: [
          ({ value }) => (typeof value === 'string' ? value.trim() : value),
        ],
      },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: {
        create: isAdminFieldAccess,
        update: isAdminFieldAccess,
      },
    },
  ],
  hooks: {
    beforeValidate: [
      // Bootstrap safeguard: If no users exist yet in the database, automatically assign 'admin' role to the first user
      async ({ data, req, operation }) => {
        if (operation === 'create' && data) {
          try {
            const countResult = await req.payload.count({
              collection: 'users',
            })
            if (countResult.totalDocs === 0) {
              data.role = 'admin'
            }
          } catch (_err) {
            // Count fallback
          }
        }
        return data
      },
    ],
    beforeDelete: [
      // Safeguard: Prevent deleting the last remaining Admin account
      async ({ id, req }) => {
        try {
          const targetUser = await req.payload.findByID({
            collection: 'users',
            id,
            disableErrors: true,
          })

          if (targetUser && targetUser.role === 'admin') {
            const adminUsers = await req.payload.find({
              collection: 'users',
              where: {
                role: {
                  equals: 'admin',
                },
              },
            })

            if (adminUsers.totalDocs <= 1) {
              throw new Error('Security Error: Cannot delete the last remaining Admin account.')
            }
          }
        } catch (err: unknown) {
          if (err instanceof Error && err.message.includes('Security Error')) {
            throw err
          }
        }
      },
    ],
  },
}
