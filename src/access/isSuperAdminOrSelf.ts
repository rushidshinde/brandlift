import type { Access } from 'payload'
import type { User } from '@/payload-types'
import { isSuperAdmin } from '@/access/isSuperAdmin'

/**
 * Allows superadmins to update any user document.
 * Allows any other logged-in user to update ONLY their own document.
 * Field-level access on `role` still restricts who can change the role itself.
 */
export const isSuperAdminOrSelf: Access<User> = ({ req: { user } }) => {
  if (!user) return false

  if (isSuperAdmin({ req: { user } } as Parameters<typeof isSuperAdmin>[0])) {
    return true
  }

  // Non-superadmins may only update their own user document
  return {
    id: {
      equals: user.id,
    },
  }
}