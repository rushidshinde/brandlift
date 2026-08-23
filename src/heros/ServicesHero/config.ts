import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const ServicesHero: Block = {
  slug: 'servicesHero',
  dbName: 'srv_hero',
  interfaceName: 'ServicesHeroBlock',
  labels: {
    singular: 'Services Hero',
    plural: 'Services Heros',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><circle cx="116" cy="120" r="14" style="fill:none;stroke:%23e5e7eb;stroke-width:2"/><rect x="145" y="116" width="90" height="8" rx="4" class="skeleton"/><rect x="100" y="160" width="420" height="64" rx="8" class="skeleton-dark"/><rect x="100" y="240" width="380" height="64" rx="8" class="skeleton-dark"/><path style="stroke:%23e5e7eb;stroke-width:1.5" d="M100 360h700"/><rect x="100" y="400" width="350" height="12" rx="6" class="skeleton"/><rect x="100" y="430" width="380" height="12" rx="6" class="skeleton"/><rect x="100" y="460" width="220" height="12" rx="6" class="skeleton"/><rect x="620" y="400" width="180" height="48" rx="24" style="fill:%23111827"/></g></svg>',
  imageAltText: 'Services Hero block preview',
  admin: {
    group: 'Heros',
  },
  fields: [
    sectionIdField,
    // Badge Group
    {
      name: 'badgeText',
      type: 'text',
      label: 'Badge Text',
      localized: true,
      defaultValue: 'Our Services',
    },
    {
      name: 'showBadgeIcon',
      type: 'checkbox',
      label: 'Show Badge Icon',
      defaultValue: true,
    },
    {
      name: 'badgeIconType',
      type: 'radio',
      label: 'Badge Icon Source',
      defaultValue: 'default',
      options: [
        { label: 'Default Sparkles Icon', value: 'default' },
        { label: 'Media Upload', value: 'media' },
        { label: 'Raw SVG Code', value: 'svg' },
      ],
      admin: {
        layout: 'horizontal',
        condition: (_, siblingData) => Boolean(siblingData?.showBadgeIcon),
      },
    },
    {
      name: 'badgeIconMedia',
      type: 'upload',
      relationTo: 'media',
      label: 'Badge Icon Image',
      admin: {
        allowCreate: false,
        condition: (_, siblingData) =>
          Boolean(siblingData?.showBadgeIcon) && siblingData?.badgeIconType === 'media',
      },
    },
    {
      name: 'badgeIconSvg',
      type: 'code',
      label: 'Badge SVG Code',
      admin: {
        language: 'html',
        condition: (_, siblingData) =>
          Boolean(siblingData?.showBadgeIcon) && siblingData?.badgeIconType === 'svg',
      },
    },

    // Headline
    {
      name: 'title',
      type: 'text',
      label: 'Main Headline',
      required: true,
      localized: true,
      defaultValue: 'Complete digital growth',
    },
    {
      name: 'titleHighlight',
      type: 'text',
      label: 'Headline Highlight (Primary Accent)',
      localized: true,
      defaultValue: 'services.',
    },

    // Description (Rich Text)
    {
      name: 'description',
      type: 'richText',
      label: 'Description',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },

    // CTA Link
    link({
      overrides: {
        name: 'ctaLink',
        label: 'CTA Link',
      },
    }),
  ],
}
