import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const FinalCTA2: Block = {
  slug: 'finalCTA2',
  dbName: 'fcta2_blk',
  interfaceName: 'FinalCTA2Block',
  labels: {
    singular: 'Final CTA 2 Section',
    plural: 'Final CTA 2 Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%233f3f46}.circle-stroke{fill:none;stroke:%2318181b;stroke-width:1.5}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><circle cx="500" cy="300" r="180" class="circle-stroke"/><circle cx="500" cy="300" r="320" class="circle-stroke"/><circle cx="500" cy="300" r="460" class="circle-stroke"/><rect x="70" y="80" width="100" height="8" rx="4" style="fill:%2327272a"/><rect x="70" y="110" width="230" height="46" rx="6" class="skeleton-bright"/><rect x="70" y="165" width="280" height="46" rx="6" class="skeleton-bright"/><rect x="70" y="220" width="220" height="46" rx="6" class="skeleton-bright"/><rect x="70" y="290" width="310" height="10" rx="5" class="skeleton-dim"/><rect x="70" y="315" width="290" height="10" rx="5" class="skeleton-dim"/><rect x="70" y="340" width="120" height="10" rx="5" class="skeleton-dim"/><rect x="70" y="380" width="140" height="40" rx="20" class="skeleton-bright"/><rect x="220" y="380" width="130" height="40" rx="20" style="fill:none;stroke:%233f3f46;stroke-width:1.5"/><rect x="245" y="397" width="80" height="6" rx="3" class="skeleton-bright"/><path style="stroke:%2327272a;stroke-width:1.5" d="M70 480h760"/><rect x="70" y="510" width="60" height="28" rx="6" class="skeleton-bright"/><rect x="70" y="550" width="100" height="8" rx="4" class="skeleton-dim"/><rect x="360" y="510" width="55" height="28" rx="6" class="skeleton-bright"/><rect x="360" y="550" width="110" height="8" rx="4" class="skeleton-dim"/><rect x="650" y="510" width="45" height="28" rx="6" class="skeleton-bright"/><rect x="650" y="550" width="90" height="8" rx="4" class="skeleton-dim"/></g></svg>',
  imageAltText: 'Final CTA 2 block preview',
  admin: {
    group: 'Call to Action',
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
      name: 'description',
      type: 'richText',
      label: 'Section Description',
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
        maxRows: 4,
      },
    }),
    {
      name: 'desktopColumns',
      type: 'select',
      label: 'Stats Desktop Columns',
      defaultValue: '3',
      options: [
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
      admin: {
        description: 'Choose column count for stats section on desktop screens',
      },
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Key Metrics / Stats',
      fields: [
        {
          name: 'prefix',
          type: 'text',
          label: 'Prefix',
          admin: {
            placeholder: '$',
            description: 'Optional prefix symbol (e.g. $)',
          },
          localized: true,
        },
        {
          name: 'value',
          type: 'number',
          label: 'Number Value',
          required: true,
          admin: {
            placeholder: '120',
            description: 'Numeric target for count animation',
          },
        },
        {
          name: 'suffix',
          type: 'text',
          label: 'Suffix',
          admin: {
            placeholder: '+',
            description: 'Optional suffix symbol (e.g. +, %)',
          },
          localized: true,
        },
        {
          name: 'decimals',
          type: 'number',
          label: 'Decimals',
          defaultValue: 0,
          admin: {
            description: 'Number of decimal places (e.g. 0 for integers, 1 for 99.9)',
          },
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label / Description',
          required: true,
          localized: true,
        },
      ],
    },
  ],
}
