import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const MissionVision: Block = {
  slug: 'missionVision',
  dbName: 'mv_blk',
  interfaceName: 'MissionVisionBlock',
  labels: {
    singular: 'Mission & Vision Section',
    plural: 'Mission & Vision Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton-light{fill:%23e5e7eb}.skeleton-light-dark{fill:%23d1d5db}.skeleton-dark-text{fill:%233f3f46}.skeleton-dark-text-bright{fill:%23f3f4f6}</style></defs><rect width="100%" height="100%" fill="%23fafafa"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="50" y="100" width="380" height="400" rx="24" style="fill:%230a0a0a"/><rect x="90" y="150" width="32" height="32" rx="8" class="skeleton-dark-text-bright"/><rect x="90" y="220" width="160" height="32" rx="6" class="skeleton-dark-text-bright"/><rect x="90" y="280" width="300" height="10" rx="5" class="skeleton-dark-text"/><rect x="90" y="310" width="320" height="10" rx="5" class="skeleton-dark-text"/><rect x="90" y="340" width="280" height="10" rx="5" class="skeleton-dark-text"/><rect x="90" y="370" width="120" height="10" rx="5" class="skeleton-dark-text"/><rect x="470" y="100" width="380" height="400" rx="24" style="fill:%23fff;stroke:%23e5e7eb;stroke-width:1.5"/><rect x="510" y="150" width="32" height="32" rx="8" class="skeleton-light-dark"/><rect x="510" y="220" width="140" height="32" rx="6" class="skeleton-light-dark"/><rect x="510" y="280" width="310" height="10" rx="5" class="skeleton-light"/><rect x="510" y="310" width="290" height="10" rx="5" class="skeleton-light"/><rect x="510" y="340" width="300" height="10" rx="5" class="skeleton-light"/><rect x="510" y="370" width="100" height="10" rx="5" class="skeleton-light"/></g></svg>',
  imageAltText: 'Mission & Vision block preview',
  admin: {
    group: 'Content',
  },
  fields: [
    {
      name: 'badgeText',
      type: 'text',
      label: 'Badge / Overline Text',
      localized: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Headline',
      localized: true,
    },
    {
      name: 'mutedHeading',
      type: 'text',
      label: 'Muted Headline Accent',
      localized: true,
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Cards',
      minRows: 1,
      fields: [
        {
          name: 'theme',
          type: 'select',
          label: 'Card Theme',
          defaultValue: 'dark',
          options: [
            { label: 'Dark Theme', value: 'dark' },
            { label: 'Light Theme', value: 'light' },
          ],
          required: true,
        },
        {
          name: 'iconName',
          type: 'select',
          label: 'Icon',
          defaultValue: 'HeartHandshake',
          options: [
            { label: 'Heart Handshake', value: 'HeartHandshake' },
            { label: 'Rocket', value: 'Rocket' },
            { label: 'Target', value: 'Target' },
            { label: 'Compass', value: 'Compass' },
            { label: 'Sparkles', value: 'Sparkles' },
            { label: 'Shield Check', value: 'ShieldCheck' },
            { label: 'Globe', value: 'Globe' },
            { label: 'Lightbulb', value: 'Lightbulb' },
            { label: 'Gem', value: 'Gem' },
            { label: 'Users', value: 'Users2' },
            { label: 'Trending Up', value: 'TrendingUp' },
          ],
        },
        {
          name: 'title',
          type: 'text',
          label: 'Card Title',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Description',
          localized: true,
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
      ],
    },
  ],
}
