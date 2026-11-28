import type { PayloadRequest } from 'payload'

export const isAdmin = ({ req: { user } }: { req: PayloadRequest }): boolean => {
  return Boolean(user && user.role === 'admin')
}

export const isAdminFieldAccess = ({ req: { user } }: { req: PayloadRequest }): boolean => {
  return Boolean(user && user.role === 'admin')
}
