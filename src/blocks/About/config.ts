import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const About: Block = {
  slug: 'about',
  dbName: 'ab_blk',
  interfaceName: 'AboutBlock',
  labels: {
    singular: 'About Section',
    plural: 'About Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>.skeleton { fill: %23e5e7eb; } .skeleton-dark { fill: %23d1d5db; } .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }</style></defs><rect width="100%" height="100%" fill="%23ffffff" /><g class="pulse"><rect x="90" y="150" width="110" height="8" rx="4" class="skeleton" /><rect x="90" y="190" width="280" height="42" rx="8" class="skeleton-dark" /><rect x="90" y="245" width="230" height="42" rx="8" class="skeleton-dark" /><rect x="90" y="300" width="130" height="42" rx="8" class="skeleton-dark" /><rect x="90" y="355" width="200" height="42" rx="8" class="skeleton-dark" /><rect x="480" y="220" width="350" height="12" rx="6" class="skeleton" /><rect x="480" y="245" width="310" height="12" rx="6" class="skeleton" /><rect x="480" y="270" width="100" height="12" rx="6" class="skeleton" /><rect x="480" y="320" width="330" height="12" rx="6" class="skeleton" /><rect x="480" y="345" width="270" height="12" rx="6" class="skeleton" /><rect x="480" y="395" width="130" height="12" rx="6" class="skeleton-dark" /></g></svg>',
  imageAltText: 'About block preview',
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
      required: true,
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
      label: 'Description',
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
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
  ],
}
