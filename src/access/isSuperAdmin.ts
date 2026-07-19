import type { Access, FieldAccess } from 'payload'

import type { User } from '@/payload-types'

const checkIsSuperAdmin = (user: User | null | undefined): boolean => {
  return user?.role === 'superadmin'
}

export const isSuperAdmin: Access<User> = ({ req: { user } }) => {
  return checkIsSuperAdmin(user)
}

export const isSuperAdminFieldLevel: FieldAccess = ({ req: { user } }) => {
  return checkIsSuperAdmin(user as User)
}
