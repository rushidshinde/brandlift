import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const Testimonials: Block = {
  slug: 'testimonials',
  dbName: 'tst_blk',
  interfaceName: 'TestimonialsBlock',
  labels: {
    singular: 'Testimonials Section',
    plural: 'Testimonials Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.border-line,.card-outline{stroke:%23f3f4f6;stroke-width:1.5}.card-outline{fill:none;stroke:%23e5e7eb}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="50" width="100" height="8" rx="4" class="skeleton"/><rect x="50" y="80" width="300" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="130" width="180" height="40" rx="6" class="skeleton-dark"/><rect x="50" y="220" width="250" height="280" rx="12" class="card-outline"/><rect x="70" y="255" width="50" height="8" rx="4" class="skeleton-dark"/><rect x="70" y="300" width="210" height="10" rx="5" class="skeleton"/><rect x="70" y="320" width="200" height="10" rx="5" class="skeleton"/><rect x="70" y="340" width="190" height="10" rx="5" class="skeleton"/><rect x="70" y="360" width="120" height="10" rx="5" class="skeleton"/><path class="border-line" d="M70 420h210"/><rect x="70" y="440" width="80" height="12" rx="6" class="skeleton-dark"/><rect x="70" y="465" width="100" height="8" rx="4" class="skeleton"/><rect x="325" y="220" width="250" height="280" rx="12" class="card-outline"/><rect x="345" y="255" width="50" height="8" rx="4" class="skeleton-dark"/><rect x="345" y="300" width="210" height="10" rx="5" class="skeleton"/><rect x="345" y="320" width="210" height="10" rx="5" class="skeleton"/><rect x="345" y="340" width="180" height="10" rx="5" class="skeleton"/><rect x="345" y="360" width="140" height="10" rx="5" class="skeleton"/><path class="border-line" d="M345 420h210"/><rect x="345" y="440" width="90" height="12" rx="6" class="skeleton-dark"/><rect x="345" y="465" width="110" height="8" rx="4" class="skeleton"/><rect x="600" y="220" width="250" height="280" rx="12" class="card-outline"/><rect x="620" y="255" width="50" height="8" rx="4" class="skeleton-dark"/><rect x="620" y="300" width="210" height="10" rx="5" class="skeleton"/><rect x="620" y="320" width="200" height="10" rx="5" class="skeleton"/><rect x="620" y="340" width="210" height="10" rx="5" class="skeleton"/><rect x="620" y="360" width="90" height="10" rx="5" class="skeleton"/><path class="border-line" d="M620 420h210"/><rect x="620" y="440" width="80" height="12" rx="6" class="skeleton-dark"/><rect x="620" y="465" width="70" height="8" rx="4" class="skeleton"/></g></svg>',
  imageAltText: 'Testimonials block preview',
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
      name: 'items',
      type: 'array',
      label: 'Testimonials',
      minRows: 1,
      fields: [
        {
          name: 'rating',
          type: 'number',
          label: 'Star Rating',
          defaultValue: 5,
          min: 1,
          max: 5,
          admin: {
            placeholder: '5',
          },
        },
        {
          name: 'quote',
          type: 'textarea',
          label: 'Quote',
          required: true,
          localized: true,
        },
        {
          name: 'name',
          type: 'text',
          label: 'Author Name',
          required: true,
          localized: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Author Role / Title',
          localized: true,
        },
      ],
    },
  ],
}
