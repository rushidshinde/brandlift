import type { Block } from 'payload'
import { FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const HighImpactHero: Block = {
  slug: 'highImpactHero',
  dbName: 'hi_hero',
  interfaceName: 'HighImpactHeroBlock',
  labels: {
    singular: 'High Impact Hero',
    plural: 'High Impact Heros',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" fill="%231e293b" rx="8"/><rect x="60" y="40" width="180" height="12" fill="%23ffffff" rx="3"/><rect x="80" y="60" width="140" height="8" fill="%2394a3b8" rx="2"/><rect x="100" y="80" width="45" height="18" fill="%2310b981" rx="4"/><rect x="155" y="80" width="45" height="18" fill="%233b82f6" rx="4"/></svg>',
  imageAltText: 'High Impact Hero block preview',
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
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'alignment',
      label: 'Alignment',
      type: 'select',
      defaultValue: 'center',
      options: [
        {
          label: 'Center',
          value: 'center',
        },
        {
          label: 'Left',
          value: 'left',
        },
        {
          label: 'Right',
          value: 'right',
        },
      ],
      required: true,
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
