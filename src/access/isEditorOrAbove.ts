import type { Access } from 'payload'

import type { User } from '@/payload-types'

const EDITOR_AND_ABOVE_ROLES: User['role'][] = ['superadmin', 'admin', 'editor']

export const isEditorOrAbove: Access<User> = ({ req: { user } }) => {
  return EDITOR_AND_ABOVE_ROLES.includes(user?.role as User['role'])
}
