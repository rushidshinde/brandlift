import type { Block } from 'payload'
import { FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const LowImpactHero: Block = {
  slug: 'lowImpactHero',
  dbName: 'low_hero',
  interfaceName: 'LowImpactHeroBlock',
  labels: {
    singular: 'Low Impact Hero',
    plural: 'Low Impact Heros',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" fill="%23f8fafc" rx="8"/><rect x="30" y="45" width="180" height="14" fill="%230f172a" rx="3"/><rect x="30" y="68" width="220" height="8" fill="%2364748b" rx="2"/><rect x="30" y="82" width="160" height="8" fill="%2364748b" rx="2"/></svg>',
  imageAltText: 'Low Impact Hero block preview',
  admin: {
    group: 'Heros',
  },
  fields: [
    sectionIdField,
    {
      name: 'richText',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
    },
  ],
}
