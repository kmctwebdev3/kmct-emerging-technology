import type { Access } from 'payload'
import type { User } from '../types/payload-types'

export const authenticated: Access<User> = ({ req: { user } }) => {
  return Boolean(user)
}
