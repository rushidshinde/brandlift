import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { icon } from '@/fields/icon'
import { sectionIdField } from '@/fields/sectionId'

export const WhyChooseUs: Block = {
  slug: 'whyChooseUs',
  dbName: 'wcu_blk',
  interfaceName: 'WhyChooseUsBlock',
  labels: {
    singular: 'Why Choose Us Section',
    plural: 'Why Choose Us Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%233f3f46}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="80" y="140" width="90" height="8" rx="4" class="skeleton-dim"/><rect x="80" y="170" width="170" height="42" rx="6" class="skeleton-bright"/><rect x="80" y="222" width="210" height="42" rx="6" class="skeleton-bright"/><rect x="80" y="274" width="240" height="42" rx="6" class="skeleton-bright"/><rect x="80" y="326" width="160" height="42" rx="6" style="fill:%234b5563"/><rect x="80" y="410" width="290" height="10" rx="5" class="skeleton-dim"/><rect x="80" y="435" width="250" height="10" rx="5" class="skeleton-dim"/><rect x="80" y="460" width="190" height="10" rx="5" class="skeleton-dim"/><circle cx="450" cy="255" r="12" class="skeleton-bright"/><rect x="475" y="250" width="130" height="10" rx="5" class="skeleton-bright"/><circle cx="450" cy="305" r="12" class="skeleton-bright"/><rect x="475" y="300" width="150" height="10" rx="5" class="skeleton-bright"/><circle cx="450" cy="355" r="12" class="skeleton-bright"/><rect x="475" y="350" width="140" height="10" rx="5" class="skeleton-bright"/><circle cx="640" cy="255" r="12" class="skeleton-bright"/><rect x="665" y="250" width="140" height="10" rx="5" class="skeleton-bright"/><circle cx="640" cy="305" r="12" class="skeleton-bright"/><rect x="665" y="300" width="160" height="10" rx="5" class="skeleton-bright"/><circle cx="640" cy="355" r="12" class="skeleton-bright"/><rect x="665" y="350" width="165" height="10" rx="5" class="skeleton-bright"/></g></svg>',
  imageAltText: 'Why Choose Us block preview',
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
      label: 'Checklist Items',
      minRows: 1,
      fields: [
        {
          name: 'text',
          type: 'text',
          label: 'Item Text',
          required: true,
          localized: true,
        },
        ...icon({ defaultValue: 'none' }),
      ],
    },
  ],
}
