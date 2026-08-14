import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const BrandLiftHero: Block = {
  slug: 'brandLiftHero',
  dbName: 'bl_hero',
  interfaceName: 'BrandLiftHeroBlock',
  labels: {
    singular: 'BrandLift Hero',
    plural: 'BrandLift Heros',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%"><defs><style>.skeleton { fill: %23e5e7eb; } .skeleton-dark { fill: %23d1d5db; } .skeleton-card { fill: %23111827; } .skeleton-card-fill { fill: %23374151; } .skeleton-card-stroke { stroke: %231f2937; } .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; } @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }</style></defs><rect width="100%" height="100%" fill="%23ffffff" /><g class="pulse"><circle cx="160" cy="80" r="12" class="skeleton-dark" /><rect x="185" y="74" width="300" height="12" rx="6" class="skeleton" /><rect x="150" y="140" width="160" height="90" rx="12" class="skeleton-dark" /><rect x="330" y="140" width="240" height="90" rx="12" class="skeleton-dark" /><rect x="590" y="140" width="340" height="90" rx="12" class="skeleton-dark" /><rect x="150" y="245" width="210" height="90" rx="12" class="skeleton" /><rect x="380" y="245" width="290" height="90" rx="12" class="skeleton" /><rect x="150" y="410" width="400" height="16" rx="8" class="skeleton" /><rect x="150" y="440" width="440" height="16" rx="8" class="skeleton" /><rect x="150" y="470" width="380" height="16" rx="8" class="skeleton" /><rect x="740" y="420" width="190" height="56" rx="28" class="skeleton-dark" /><path d="M 150 670 Q 150 630 190 630 L 1250 630 Q 1290 630 1290 670 L 1290 900 L 150 900 Z" class="skeleton-card" /><rect x="1220" y="660" width="40" height="12" rx="6" class="skeleton-card-fill" /><circle cx="720" cy="950" r="320" fill="none" stroke-width="2" class="skeleton-card-stroke" /><circle cx="720" cy="950" r="220" fill="none" stroke-width="2" class="skeleton-card-stroke" /><circle cx="720" cy="950" r="120" fill="%23ffffff" opacity="0.9" /></g></svg>',
  imageAltText: 'BrandLift Hero block preview',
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
    },
    {
      name: 'titleHighlight',
      type: 'text',
      label: 'Headline Highlight (Muted Accent)',
      localized: true,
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

    // Visual Media Card
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Visual Media Card (Image or Video)',
    },
  ],
}
