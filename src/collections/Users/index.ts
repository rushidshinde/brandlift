import type { CollectionConfig } from 'payload'
import { setSuperAdminOnFirstUser } from '@/collections/Users/hooks/setSuperAdminOnFirstUser'
import { authenticated } from '@/access/authenticated'
import { isSuperAdmin, isSuperAdminFieldLevel } from '@/access/isSuperAdmin'
import { isSuperAdminOrSelf } from '@/access/isSuperAdminOrSelf'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    create: isSuperAdmin,
    delete: isSuperAdmin,
    read: authenticated,
    update: isSuperAdminOrSelf,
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
      access: {
        // Only a superadmin may change the role value, regardless of
        // whether the collection-level `update` access allowed the request.
        update: isSuperAdminFieldLevel,
      },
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
        components: {
          Field: '@/collections/Users/components/RoleSelectField#default',
        },
      },
    },
  ],
}
