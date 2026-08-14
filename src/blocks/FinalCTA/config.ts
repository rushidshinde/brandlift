import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const FinalCTA: Block = {
  slug: 'finalCTA',
  dbName: 'fcta_blk',
  interfaceName: 'FinalCTABlock',
  labels: {
    singular: 'Final CTA Section',
    plural: 'Final CTA Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton{fill:%233f3f46}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="190" width="140" height="8" rx="4" class="skeleton"/><rect x="70" y="220" width="320" height="56" rx="8" class="skeleton-bright"/><rect x="70" y="286" width="290" height="56" rx="8" class="skeleton-bright"/><rect x="70" y="380" width="160" height="44" rx="22" class="skeleton-bright"/><rect x="250" y="397" width="130" height="10" rx="5" class="skeleton"/></g></svg>',
  imageAltText: 'Final CTA block preview',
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
    linkGroup({
      overrides: {
        maxRows: 4,
      },
    }),
  ],
}
