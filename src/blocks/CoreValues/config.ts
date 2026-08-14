import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { icon } from '@/fields/icon'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const CoreValues: Block = {
  slug: 'coreValues',
  dbName: 'cv_blk',
  interfaceName: 'CoreValuesBlock',
  labels: {
    singular: 'Core Values Section',
    plural: 'Core Values Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.skeleton-icon{fill:%23111827}.card-outline{fill:%23fff;stroke:%23e5e7eb;stroke-width:1.5}</style></defs><rect width="100%" height="100%" fill="%23fafafa"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="50" width="80" height="8" rx="4" class="skeleton"/><rect x="50" y="80" width="280" height="36" rx="6" class="skeleton-dark"/><rect x="50" y="125" width="240" height="36" rx="6" class="skeleton-dark"/><rect x="50" y="170" width="140" height="36" rx="6" class="skeleton-dark"/><rect x="580" y="140" width="250" height="10" rx="5" class="skeleton"/><rect x="580" y="160" width="270" height="10" rx="5" class="skeleton"/><rect x="580" y="180" width="120" height="10" rx="5" class="skeleton"/><rect x="50" y="240" width="250" height="150" rx="12" class="card-outline"/><rect x="70" y="265" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="70" y="310" width="80" height="14" rx="5" class="skeleton-dark"/><rect x="70" y="340" width="210" height="8" rx="4" class="skeleton"/><rect x="70" y="355" width="210" height="8" rx="4" class="skeleton"/><rect x="70" y="370" width="50" height="8" rx="4" class="skeleton"/><rect x="325" y="240" width="250" height="150" rx="12" class="card-outline"/><rect x="345" y="265" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="345" y="310" width="90" height="14" rx="5" class="skeleton-dark"/><rect x="345" y="340" width="200" height="8" rx="4" class="skeleton"/><rect x="345" y="355" width="180" height="8" rx="4" class="skeleton"/><rect x="600" y="240" width="250" height="150" rx="12" class="card-outline"/><rect x="620" y="265" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="620" y="310" width="110" height="14" rx="5" class="skeleton-dark"/><rect x="620" y="340" width="210" height="8" rx="4" class="skeleton"/><rect x="620" y="355" width="170" height="8" rx="4" class="skeleton"/><rect x="50" y="410" width="250" height="150" rx="12" class="card-outline"/><rect x="70" y="435" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="70" y="480" width="90" height="14" rx="5" class="skeleton-dark"/><rect x="70" y="510" width="190" height="8" rx="4" class="skeleton"/><rect x="70" y="525" width="190" height="8" rx="4" class="skeleton"/><rect x="325" y="410" width="250" height="150" rx="12" class="card-outline"/><rect x="345" y="435" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="345" y="480" width="120" height="14" rx="5" class="skeleton-dark"/><rect x="345" y="510" width="210" height="8" rx="4" class="skeleton"/><rect x="345" y="525" width="160" height="8" rx="4" class="skeleton"/><rect x="600" y="410" width="250" height="150" rx="12" class="card-outline"/><rect x="620" y="435" width="28" height="28" rx="8" class="skeleton-icon"/><rect x="620" y="480" width="130" height="14" rx="5" class="skeleton-dark"/><rect x="620" y="510" width="210" height="8" rx="4" class="skeleton"/><rect x="620" y="525" width="170" height="8" rx="4" class="skeleton"/></g></svg>',
  imageAltText: 'Core Values block preview',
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
      name: 'items',
      type: 'array',
      label: 'Value Items',
      minRows: 1,
      fields: [
        ...icon({ defaultValue: 'lucide' }),
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          localized: true,
        },
        link({
          appearances: false,
          disableLabel: true,
          optional: true,
          overrides: {
            admin: {
              description: 'Optional link to wrap the card',
            },
          },
        }),

      ],
    },
  ],
}
