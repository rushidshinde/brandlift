import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const TrustedBy: Block = {
  slug: 'trustedBy',
  dbName: 'tr_by',
  interfaceName: 'TrustedByBlock',
  labels: {
    singular: 'Trusted By',
    plural: 'Trusted By Blocks',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>.skeleton { fill: %23e5e7eb; } .skeleton-dark { fill: %23d1d5db; } .border-line { stroke: %23f3f4f6; stroke-width: 2; } .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }</style></defs><rect width="100%" height="100%" fill="%23ffffff" /><line x1="0" y1="200" x2="900" y2="200" class="border-line" /><line x1="0" y1="400" x2="900" y2="400" class="border-line" /><g class="pulse"><rect x="360" y="250" width="180" height="12" rx="6" class="skeleton" /><rect x="72" y="315" width="80" height="24" rx="6" class="skeleton-dark" /><rect x="224" y="315" width="140" height="24" rx="6" class="skeleton-dark" /><rect x="436" y="315" width="80" height="24" rx="6" class="skeleton-dark" /><rect x="588" y="315" width="90" height="24" rx="6" class="skeleton-dark" /><rect x="750" y="315" width="80" height="24" rx="6" class="skeleton-dark" /></g></svg>',
  imageAltText: 'Trusted By block preview',
  admin: {
    group: 'Social Proof',
  },
  fields: [
    sectionIdField,
    {
      name: 'heading',
      type: 'richText',
      label: 'Heading Text',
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
      name: 'logos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Logos',
    },
    {
      name: 'speed',
      type: 'number',
      label: 'Marquee Speed (Seconds)',
      defaultValue: 25,
      admin: {
        description: 'Duration in seconds for one full marquee loop. Lower value = faster.',
      },
    },
  ],
}
