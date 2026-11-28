import type { PayloadRequest } from 'payload'

export const isAdminOrEditor = ({ req: { user } }: { req: PayloadRequest }): boolean => {
  if (!user) return false
  return user.role === 'admin' || user.role === 'editor'
}
