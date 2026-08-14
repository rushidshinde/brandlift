import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const Timeline: Block = {
  slug: 'timeline',
  dbName: 'tm_blk',
  interfaceName: 'TimelineBlock',
  labels: {
    singular: 'Timeline Section',
    plural: 'Timeline Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.border-line{stroke:%23e5e7eb;stroke-width:2}</style></defs><rect width="100%" height="100%" fill="%23fafafa"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="100" y="50" width="60" height="8" rx="4" class="skeleton"/><rect x="100" y="80" width="220" height="36" rx="6" class="skeleton-dark"/><rect x="100" y="170" width="45" height="18" rx="4" class="skeleton-dark"/><path class="border-line" d="M170 165v70"/><rect x="200" y="170" width="150" height="14" rx="5" class="skeleton-dark"/><rect x="200" y="195" width="310" height="10" rx="5" class="skeleton"/><rect x="200" y="215" width="180" height="10" rx="5" class="skeleton"/><rect x="100" y="265" width="40" height="18" rx="4" class="skeleton-dark"/><path class="border-line" d="M170 260v70"/><rect x="200" y="265" width="120" height="14" rx="5" class="skeleton-dark"/><rect x="200" y="290" width="340" height="10" rx="5" class="skeleton"/><rect x="200" y="310" width="120" height="10" rx="5" class="skeleton"/><rect x="100" y="360" width="45" height="18" rx="4" class="skeleton-dark"/><path class="border-line" d="M170 355v70"/><rect x="200" y="360" width="130" height="14" rx="5" class="skeleton-dark"/><rect x="200" y="385" width="330" height="10" rx="5" class="skeleton"/><rect x="200" y="405" width="190" height="10" rx="5" class="skeleton"/><rect x="100" y="455" width="45" height="18" rx="4" class="skeleton-dark"/><path class="border-line" d="M170 450v55"/><rect x="200" y="455" width="110" height="14" rx="5" class="skeleton-dark"/><rect x="200" y="480" width="280" height="10" rx="5" class="skeleton"/></g></svg>',
  imageAltText: 'Timeline block preview',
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
      name: 'items',
      type: 'array',
      label: 'Timeline Items',
      minRows: 1,
      fields: [
        {
          name: 'year',
          type: 'text',
          label: 'Year / Timeframe',
          required: true,
          localized: true,
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
          required: true,
          localized: true,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
      ],
    },
  ],
}
