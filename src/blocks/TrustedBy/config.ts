import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const TrustedBy: Block = {
  slug: 'trustedBy',
  dbName: 'tr_by',
  interfaceName: 'TrustedByBlock',
  labels: {
    singular: 'Trusted By',
    plural: 'Trusted By Blocks',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 250" width="100%" height="100%"><defs><style>.skeleton { fill: %23e5e7eb; } .skeleton-dark { fill: %23d1d5db; } .border-line { stroke: %23f3f4f6; stroke-width: 2; } .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }</style></defs><rect width="100%" height="100%" fill="%23ffffff" /><line x1="0" y1="20" x2="1440" y2="20" class="border-line" /><line x1="0" y1="240" x2="1440" y2="240" class="border-line" /><g class="pulse"><rect x="630" y="80" width="180" height="12" rx="6" class="skeleton" /><rect x="230" y="145" width="80" height="24" rx="6" class="skeleton-dark" /><rect x="440" y="145" width="140" height="24" rx="6" class="skeleton-dark" /><rect x="680" y="145" width="80" height="24" rx="6" class="skeleton-dark" /><rect x="900" y="145" width="90" height="24" rx="6" class="skeleton-dark" /><rect x="1130" y="145" width="80" height="24" rx="6" class="skeleton-dark" /></g></svg>',
  imageAltText: 'Trusted By block preview',
  fields: [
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
      type: 'array',
      label: 'Logos',
      dbName: 'tr_by_logos',
      labels: {
        singular: 'Logo',
        plural: 'Logos',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Logo Image',
        },
      ],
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
