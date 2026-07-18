import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { isAdminOrAbove } from '@/access/isAdminOrAbove'
import { isEditorOrAbove } from '@/access/isEditorOrAbove'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: isEditorOrAbove,
    delete: isAdminOrAbove,
    read: anyone,
    update: isEditorOrAbove,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
