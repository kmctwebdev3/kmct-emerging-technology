import type { Access } from 'payload'
import type { User } from '../types/payload-types'

export const adminOrSelf: Access<User> = ({ req: { user } }) => {
  if (!user) {
    return false
  }

  if (user.role === 'admin') {
    return true
  }

  // Editors can only read/update their own user record
  return {
    id: {
      equals: user.id,
    },
  }
}
