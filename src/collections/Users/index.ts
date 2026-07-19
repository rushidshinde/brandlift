import type { CollectionConfig } from 'payload'
import { isSuperAdmin } from '@/access/isSuperAdmin'
import { setSuperAdminOnFirstUser } from '@/collections/Users/hooks/setSuperAdminOnFirstUser'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    create: isSuperAdmin,
    delete: isSuperAdmin,
    read: isSuperAdmin,
    update: isSuperAdmin,
  },
  hooks: {
    beforeChange: [setSuperAdminOnFirstUser],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      // superadmin must remain in the options array so the DB enum includes it
      // and Payload field validation accepts the value set by the hook.
      // It is hidden from the admin UI via admin.condition below.
      options: [
        { label: 'Super Admin', value: 'superadmin' },
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
      defaultValue: 'viewer',
      required: true,
      saveToJWT: true,
      admin: {
        // Hide the role field:
        //   - On the Create First User page (no logged-in user): hook assigns superadmin.
        //   - When the current logged-in user IS a superadmin editing their own profile.
        // For new user creation in CMS, the field is shown but superadmin is not
        // selectable via the UI because access.create is restricted to superadmins only
        // and the hook is the sole mechanism for that value.
        condition: (_data, siblingData, { user }) => {
          if (!user) return false // hide on create-first-user page
          if (siblingData?.role === 'superadmin') return false // hide when editing a superadmin
          return true
        },
      },
    },
  ],
}
