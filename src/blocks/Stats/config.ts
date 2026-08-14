import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const Stats: Block = {
  slug: 'stats',
  dbName: 'sts_blk',
  interfaceName: 'StatsBlock',
  labels: {
    singular: 'Stats Section',
    plural: 'Stats Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="150" width="80" height="8" rx="4" class="skeleton"/><rect x="50" y="180" width="280" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="230" width="260" height="40" rx="6" class="skeleton-dark"/><path d="M50 340h180m20 0h180m20 0h180m20 0h180" style="stroke:%23e5e7eb;stroke-width:1.5"/><rect x="50" y="380" width="90" height="36" rx="6" class="skeleton-dark"/><rect x="50" y="440" width="120" height="10" rx="5" class="skeleton"/><rect x="250" y="380" width="60" height="36" rx="6" class="skeleton-dark"/><rect x="250" y="440" width="110" height="10" rx="5" class="skeleton"/><rect x="450" y="380" width="55" height="36" rx="6" class="skeleton-dark"/><rect x="450" y="440" width="100" height="10" rx="5" class="skeleton"/><rect x="650" y="380" width="80" height="36" rx="6" class="skeleton-dark"/><rect x="650" y="440" width="140" height="10" rx="5" class="skeleton"/></g></svg>',
  imageAltText: 'Stats block preview',
  admin: {
    group: 'Social Proof',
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
      name: 'stats',
      type: 'array',
      label: 'Stat Metrics',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'prefix',
              type: 'text',
              label: 'Prefix',
              localized: true,
              admin: {
                width: '25%',
                placeholder: '$',
              },
            },
            {
              name: 'value',
              type: 'number',
              label: 'Numeric Target',
              required: true,
              defaultValue: 0,
              admin: {
                width: '35%',
                placeholder: '120',
              },
            },
            {
              name: 'suffix',
              type: 'text',
              label: 'Suffix',
              localized: true,
              admin: {
                width: '25%',
                placeholder: '+',
              },
            },
            {
              name: 'decimals',
              type: 'number',
              label: 'Decimals',
              defaultValue: 0,
              min: 0,
              max: 1,
              admin: {
                width: '15%',
                placeholder: '0',
                description: '0 for integer, 1 for float',
              },
            },
          ],
        },
        {
          name: 'label',
          type: 'text',
          label: 'Metric Label',
          required: true,
          localized: true,
          admin: {
            placeholder: 'Projects delivered',
          },
        },
      ],
    },
  ],
}
