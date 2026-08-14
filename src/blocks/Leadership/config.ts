import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const Leadership: Block = {
  slug: 'leadership',
  dbName: 'ldr_blk',
  interfaceName: 'LeadershipBlock',
  labels: {
    singular: 'Leadership Section',
    plural: 'Leadership Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%23d1d5db}</style></defs><rect width="100%" height="100%" style="fill:%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="80" y="80" width="100" height="8" rx="4" class="skeleton-dim"/><rect x="80" y="110" width="300" height="36" rx="6" class="skeleton-bright"/><rect x="80" y="155" width="240" height="36" rx="6" class="skeleton-bright"/><rect x="520" y="110" width="300" height="12" rx="6" class="skeleton-dim"/><rect x="520" y="132" width="260" height="12" rx="6" class="skeleton-dim"/><rect x="80" y="240" width="170" height="230" rx="16" class="skeleton-bright"/><rect x="270" y="240" width="170" height="230" rx="16" class="skeleton-bright"/><rect x="460" y="240" width="170" height="230" rx="16" class="skeleton-bright"/><rect x="650" y="240" width="170" height="230" rx="16" class="skeleton-bright"/><circle cx="780" cy="510" r="4" class="skeleton-dim"/><circle cx="795" cy="510" r="4" class="skeleton-dim"/><rect x="810" y="506" width="18" height="8" rx="4" class="skeleton-bright"/></g></svg>',
  imageAltText: 'Leadership section block preview',
  admin: {
    group: 'Content',
  },
  fields: [
    sectionIdField,
    {
      name: 'badgeText',
      type: 'text',
      label: 'Badge / Overline Text',
      localized: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Headline',
      localized: true,
    },
    {
      name: 'mutedHeading',
      type: 'text',
      label: 'Muted Headline Accent',
      localized: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Section Description',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'members',
      type: 'array',
      label: 'Team Members',
      minRows: 1,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
          localized: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role / Position',
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Member Photo',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          label: 'Social / Profile Links',
          fields: [
            link({
              appearances: false,
              disableLabel: true,
              optional: false,
            }),
          ],
        },
      ],
    },
  ],
}
