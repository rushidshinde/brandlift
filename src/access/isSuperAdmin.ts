import type { Access } from 'payload'

import type { User } from '@/payload-types'

export const isSuperAdmin: Access<User> = ({ req: { user } }) => {
  return user?.role === 'superadmin'
}
