import type { Block } from 'payload'
import { FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const SliderHero: Block = {
  slug: 'sliderHero',
  dbName: 'slide_hero',
  interfaceName: 'SliderHeroBlock',
  labels: {
    singular: 'Slider Hero',
    plural: 'Slider Heros',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" fill="%230f172a" rx="8"/><rect x="40" y="40" width="140" height="12" fill="%23ffffff" rx="3"/><rect x="40" y="60" width="180" height="8" fill="%2394a3b8" rx="2"/><rect x="40" y="78" width="45" height="16" fill="%233b82f6" rx="4"/><circle cx="135" cy="130" r="4" fill="%23ffffff"/><circle cx="150" cy="130" r="4" fill="%2364748b"/><circle cx="165" cy="130" r="4" fill="%2364748b"/></svg>',
  imageAltText: 'Slider Hero block preview',
  admin: {
    group: 'Heros',
  },
  fields: [
    sectionIdField,
    {
      name: 'slide',
      labels: {
        singular: 'Slide',
        plural: 'Slides',
      },
      type: 'array',
      dbName: 'heroSlider',
      maxRows: 7,
      fields: [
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
    },
    {
      type: 'row',
      fields: [
        {
          name: 'autoplay',
          type: 'checkbox',
          defaultValue: true,
          required: true,
          admin: {
            width: '50%',
            description: 'uncheck to disable autoplay.',
          },
        },
        {
          name: 'timeCount',
          label: 'Show Time Counter',
          type: 'checkbox',
          defaultValue: false,
          required: true,
          admin: {
            width: '50%',
            description: 'check to show time counter on bottom left corner.',
            condition: (_, { autoplay } = {}) => autoplay,
          },
        },
        {
          name: 'delay',
          type: 'number',
          defaultValue: 5,
          required: true,
          min: 1,
          admin: {
            width: '100%',
            description: 'Add delay time in seconds.',
            condition: (_, { autoplay } = {}) => autoplay,
          },
        },
      ],
    },
  ],
}
