import type { CollectionBeforeChangeHook } from 'payload'

import type { User } from '@/payload-types'

/**
 * Automatically assigns the `superadmin` role to the first user ever created.
 * This runs server-side and cannot be bypassed from the UI.
 */
export const setSuperAdminOnFirstUser: CollectionBeforeChangeHook<User> = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create') return data

  const { totalDocs } = await req.payload.count({ collection: 'users' })

  if (totalDocs === 0) {
    return { ...data, role: 'superadmin' }
  }

  return data
}
