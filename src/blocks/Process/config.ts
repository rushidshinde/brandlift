import type { Block } from 'payload'
import { sectionIdField } from '@/fields/sectionId'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Process: Block = {
  slug: 'process',
  dbName: 'prc_blk',
  interfaceName: 'ProcessBlock',
  labels: {
    singular: 'Process Section',
    plural: 'Process Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}</style></defs><rect width="100%" height="100%" fill="%23fafafa"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="50" width="80" height="8" rx="4" class="skeleton"/><rect x="50" y="80" width="260" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="130" width="240" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="220" width="800" height="260" rx="16" style="fill:none;stroke:%23e5e7eb;stroke-width:1.5"/><path d="M250 220v260m200-260v260m200-260v260" style="stroke:%23e5e7eb;stroke-width:1.5"/><rect x="70" y="250" width="12" height="10" rx="5" class="skeleton"/><rect x="70" y="320" width="70" height="20" rx="6" class="skeleton-dark"/><rect x="70" y="360" width="150" height="10" rx="5" class="skeleton"/><rect x="70" y="380" width="160" height="10" rx="5" class="skeleton"/><rect x="70" y="400" width="140" height="10" rx="5" class="skeleton"/><rect x="70" y="420" width="100" height="10" rx="5" class="skeleton"/><rect x="270" y="250" width="14" height="10" rx="5" class="skeleton"/><rect x="270" y="320" width="60" height="20" rx="6" class="skeleton-dark"/><rect x="270" y="360" width="160" height="10" rx="5" class="skeleton"/><rect x="270" y="380" width="150" height="10" rx="5" class="skeleton"/><rect x="270" y="400" width="130" height="10" rx="5" class="skeleton"/><rect x="470" y="250" width="14" height="10" rx="5" class="skeleton"/><rect x="470" y="320" width="60" height="20" rx="6" class="skeleton-dark"/><rect x="470" y="360" width="150" height="10" rx="5" class="skeleton"/><rect x="470" y="380" width="160" height="10" rx="5" class="skeleton"/><rect x="470" y="400" width="140" height="10" rx="5" class="skeleton"/><rect x="470" y="420" width="110" height="10" rx="5" class="skeleton"/><rect x="670" y="250" width="14" height="10" rx="5" class="skeleton"/><rect x="670" y="320" width="65" height="20" rx="6" class="skeleton-dark"/><rect x="670" y="360" width="160" height="10" rx="5" class="skeleton"/><rect x="670" y="380" width="150" height="10" rx="5" class="skeleton"/><rect x="670" y="400" width="155" height="10" rx="5" class="skeleton"/><rect x="670" y="420" width="120" height="10" rx="5" class="skeleton"/></g></svg>',
  imageAltText: 'Process block preview',
  admin: {
    group: 'Features & Services',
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
      name: 'richText',
      type: 'richText',
      label: 'Headline / Content',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'steps',
      type: 'array',
      label: 'Process Steps',
      minRows: 1,
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Step Number',
          admin: {
            placeholder: '01',
            description: 'Optional custom number (e.g. 01). If left blank, position index is used.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Step Title',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Step Description',
          localized: true,
        },
      ],
    },
  ],
}
