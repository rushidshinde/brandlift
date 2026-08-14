import type { Block } from 'payload'
import { FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const MediumImpactHero: Block = {
  slug: 'mediumImpactHero',
  dbName: 'med_hero',
  interfaceName: 'MediumImpactHeroBlock',
  labels: {
    singular: 'Medium Impact Hero',
    plural: 'Medium Impact Heros',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" fill="%23f8fafc" rx="8"/><rect x="40" y="25" width="160" height="10" fill="%230f172a" rx="2"/><rect x="40" y="42" width="220" height="6" fill="%2364748b" rx="2"/><rect x="40" y="58" width="40" height="14" fill="%233b82f6" rx="3"/><rect x="30" y="85" width="240" height="50" fill="%23e2e8f0" rx="4"/><circle cx="150" cy="110" r="12" fill="%23cbd5e1"/></svg>',
  imageAltText: 'Medium Impact Hero block preview',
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
