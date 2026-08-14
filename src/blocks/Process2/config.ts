import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { icon } from '@/fields/icon'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const Process2: Block = {
  slug: 'process2',
  dbName: 'prc2_blk',
  interfaceName: 'Process2Block',
  labels: {
    singular: 'Process Section 2',
    plural: 'Process Sections 2',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.skeleton-icon{fill:%23111827}</style></defs><rect width="100%" height="100%" fill="%23fafafa"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="410" y="50" width="80" height="8" rx="4" class="skeleton"/><rect x="200" y="80" width="500" height="40" rx="6" class="skeleton-dark"/><rect x="250" y="130" width="400" height="40" rx="6" class="skeleton-dark"/><rect x="260" y="200" width="380" height="10" rx="5" class="skeleton"/><rect x="310" y="220" width="280" height="10" rx="5" class="skeleton"/><rect x="50" y="280" width="800" height="260" rx="16" style="fill:%23fff;stroke:%23e5e7eb;stroke-width:1.5"/><path d="M210 280v260m160-260v260m160-260v260m160-260v260M120 330h70m90 0h70m90 0h70m90 0h70" style="stroke:%23e5e7eb;stroke-width:1.5"/><rect x="70" y="310" width="40" height="40" rx="10" class="skeleton-icon"/><rect x="70" y="375" width="16" height="10" rx="5" class="skeleton"/><rect x="70" y="395" width="90" height="18" rx="6" class="skeleton-dark"/><rect x="70" y="430" width="120" height="8" rx="4" class="skeleton"/><rect x="70" y="448" width="115" height="8" rx="4" class="skeleton"/><rect x="70" y="466" width="110" height="8" rx="4" class="skeleton"/><rect x="70" y="484" width="70" height="8" rx="4" class="skeleton"/><rect x="230" y="310" width="40" height="40" rx="10" class="skeleton-icon"/><rect x="230" y="375" width="16" height="10" rx="5" class="skeleton"/><rect x="230" y="395" width="80" height="18" rx="6" class="skeleton-dark"/><rect x="230" y="430" width="115" height="8" rx="4" class="skeleton"/><rect x="230" y="448" width="120" height="8" rx="4" class="skeleton"/><rect x="230" y="466" width="105" height="8" rx="4" class="skeleton"/><rect x="230" y="484" width="60" height="8" rx="4" class="skeleton"/><rect x="390" y="310" width="40" height="40" rx="10" class="skeleton-icon"/><rect x="390" y="375" width="16" height="10" rx="5" class="skeleton"/><rect x="390" y="395" width="60" height="18" rx="6" class="skeleton-dark"/><rect x="390" y="430" width="100" height="8" rx="4" class="skeleton"/><rect x="390" y="448" width="125" height="8" rx="4" class="skeleton"/><rect x="390" y="466" width="115" height="8" rx="4" class="skeleton"/><rect x="390" y="484" width="45" height="8" rx="4" class="skeleton"/><rect x="550" y="310" width="40" height="40" rx="10" class="skeleton-icon"/><rect x="550" y="375" width="16" height="10" rx="5" class="skeleton"/><rect x="550" y="395" width="75" height="18" rx="6" class="skeleton-dark"/><rect x="550" y="430" width="120" height="8" rx="4" class="skeleton"/><rect x="550" y="448" width="90" height="8" rx="4" class="skeleton"/><rect x="550" y="466" width="105" height="8" rx="4" class="skeleton"/><rect x="550" y="484" width="100" height="8" rx="4" class="skeleton"/><rect x="710" y="310" width="40" height="40" rx="10" class="skeleton-icon"/><rect x="710" y="375" width="16" height="10" rx="5" class="skeleton"/><rect x="710" y="395" width="55" height="18" rx="6" class="skeleton-dark"/><rect x="710" y="430" width="100" height="8" rx="4" class="skeleton"/><rect x="710" y="448" width="120" height="8" rx="4" class="skeleton"/><rect x="710" y="466" width="110" height="8" rx="4" class="skeleton"/><rect x="710" y="484" width="60" height="8" rx="4" class="skeleton"/></g></svg>',
  imageAltText: 'Process 2 block preview',
  admin: {
    group: 'Features & Services',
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
      name: 'description',
      type: 'richText',
      label: 'Section Description',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Grid Columns (Desktop)',
      defaultValue: '5',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
        { label: '5 Columns', value: '5' },
      ],
    },
    {
      name: 'steps',
      type: 'array',
      label: 'Process Steps',
      minRows: 1,
      fields: [
        ...icon({ defaultValue: 'lucide' }),
        {
          name: 'number',
          type: 'text',
          label: 'Step Number',
          admin: {
            placeholder: '01',
            description: 'Optional custom number (e.g. 01). If left blank, position index is used.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Step Title',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Step Description',
          localized: true,
        },
        link({
          appearances: false,
          disableLabel: true,
          optional: true,
          overrides: {
            admin: {
              description: 'Optional link for step card',
            },
          },
        }),
      ],
    },
  ],
}
