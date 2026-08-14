import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { linkGroup } from '@/fields/linkGroup'
import { sectionIdField } from '@/fields/sectionId'

export const AboutHero: Block = {
  slug: 'aboutHero',
  dbName: 'abh_hero',
  interfaceName: 'AboutHeroBlock',
  labels: {
    singular: 'About Hero',
    plural: 'About Heros',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton-black{fill:%23111827}.skeleton-gray{fill:%239ca3af}.skeleton-light{fill:%23e5e7eb}.skeleton-card-text{fill:%23f3f4f6}.skeleton-card-stroke,.skeleton-stroke{fill:none;stroke-width:1.5}.skeleton-stroke{stroke:%23e5e7eb}.skeleton-card-stroke{stroke:%231f2937}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="50" width="100" height="24" rx="12" class="skeleton-stroke"/><rect x="85" y="59" width="70" height="6" rx="3" class="skeleton-gray"/><rect x="70" y="95" width="230" height="46" rx="8" class="skeleton-black"/><rect x="70" y="150" width="190" height="46" rx="8" class="skeleton-black"/><rect x="70" y="205" width="200" height="46" rx="8" class="skeleton-gray"/><rect x="70" y="260" width="170" height="46" rx="8" class="skeleton-gray"/><rect x="70" y="340" width="310" height="10" rx="5" class="skeleton-light"/><rect x="70" y="365" width="330" height="10" rx="5" class="skeleton-light"/><rect x="70" y="390" width="260" height="10" rx="5" class="skeleton-light"/><rect x="70" y="440" width="120" height="36" rx="18" fill="%23059669"/><rect x="85" y="455" width="90" height="6" rx="3" fill="%23fff" opacity=".8"/><rect x="205" y="440" width="110" height="36" rx="18" class="skeleton-stroke"/><rect x="225" y="455" width="70" height="6" rx="3" class="skeleton-black"/><rect x="490" y="50" width="340" height="500" rx="24" style="fill:%230a0a0a"/><circle cx="660" cy="280" r="140" class="skeleton-card-stroke"/><circle cx="660" cy="280" r="85" class="skeleton-card-stroke"/><circle cx="660" cy="280" r="40" fill="%23fff"/><rect x="520" y="450" width="70" height="8" rx="4" style="fill:%234b5563"/><rect x="520" y="475" width="140" height="18" rx="6" class="skeleton-card-text"/><rect x="520" y="500" width="100" height="18" rx="6" class="skeleton-card-text"/></g></svg>',
  imageAltText: 'About Hero block preview',
  admin: {
    group: 'Heros',
  },
  fields: [
    sectionIdField,
    // Badge / Overline
    {
      name: 'badgeText',
      type: 'text',
      label: 'Badge Text',
      localized: true,
      defaultValue: 'About BrandLift',
    },

    // Headline
    {
      name: 'title',
      type: 'text',
      label: 'Main Headline',
      required: true,
      localized: true,
      defaultValue: "BrandLift isn't just",
    },
    {
      name: 'titleHighlight',
      type: 'text',
      label: 'Muted Accent Headline',
      localized: true,
      defaultValue: 'another agency.',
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

    // CTA Links
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),

    // Right Side Options
    {
      name: 'rightSideType',
      type: 'select',
      label: 'Right Side Style',
      defaultValue: 'default',
      options: [
        { label: 'Default Graphic (Concentric Circles)', value: 'default' },
        { label: 'Uploaded Image', value: 'image' },
      ],
      required: true,
    },
    {
      name: 'rightSideSubtitle',
      type: 'text',
      label: 'Right Side Subtitle',
      localized: true,
      defaultValue: 'Since 2020',
    },
    {
      name: 'rightSideTitle',
      type: 'text',
      label: 'Right Side Title',
      localized: true,
      defaultValue: 'Building Brands That Move.',
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Right Side Image',
      localized: true,
      admin: {
        condition: (_, siblingData) => siblingData?.rightSideType === 'image',
      },
    },
  ],
}
