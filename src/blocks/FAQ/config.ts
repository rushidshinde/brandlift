import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const FAQ: Block = {
  slug: 'faq',
  dbName: 'faq_blk',
  interfaceName: 'FAQBlock',
  labels: {
    singular: 'FAQ Section',
    plural: 'FAQ Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.border-line{stroke:%23f3f4f6;stroke-width:1.5}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="190" width="40" height="8" rx="4" class="skeleton"/><rect x="50" y="220" width="180" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="270" width="280" height="40" rx="6" class="skeleton-dark"/><rect x="450" y="100" width="400" height="395" rx="12" style="fill:%23fafafa;stroke:%23f3f4f6;stroke-width:1.5"/><rect x="470" y="125" width="150" height="12" rx="6" class="skeleton-dark"/><circle cx="820" cy="131" r="6" class="skeleton"/><rect x="470" y="165" width="340" height="10" rx="5" class="skeleton"/><rect x="470" y="185" width="260" height="10" rx="5" class="skeleton"/><path class="border-line" d="M450 225h400"/><rect x="470" y="255" width="280" height="12" rx="6" class="skeleton-dark"/><circle cx="820" cy="261" r="6" class="skeleton"/><path class="border-line" d="M450 295h400"/><rect x="470" y="325" width="240" height="12" rx="6" class="skeleton-dark"/><circle cx="820" cy="331" r="6" class="skeleton"/><path class="border-line" d="M450 365h400"/><rect x="470" y="395" width="180" height="12" rx="6" class="skeleton-dark"/><circle cx="820" cy="401" r="6" class="skeleton"/><path class="border-line" d="M450 435h400"/><rect x="470" y="465" width="200" height="12" rx="6" class="skeleton-dark"/><circle cx="820" cy="471" r="6" class="skeleton"/></g></svg>',
  imageAltText: 'FAQ block preview',
  admin: {
    group: 'FAQ',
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
      name: 'items',
      type: 'array',
      label: 'FAQ Items',
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Question',
          required: true,
          localized: true,
        },
        {
          name: 'answer',
          type: 'richText',
          label: 'Answer',
          required: true,
          localized: true,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h4', 'h5', 'h6'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
      ],
    },
  ],
}
