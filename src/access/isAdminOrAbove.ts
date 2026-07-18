import type { Access } from 'payload'

import type { User } from '@/payload-types'

export const isAdminOrAbove: Access<User> = ({ req: { user } }) => {
  return user?.role === 'superadmin' || user?.role === 'admin'
}
