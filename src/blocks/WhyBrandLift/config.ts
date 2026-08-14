import type { Block } from 'payload'
import { sectionIdField } from '@/fields/sectionId'

export const WhyBrandLift: Block = {
  slug: 'whyBrandLift',
  dbName: 'wbl_blk',
  interfaceName: 'WhyBrandLiftBlock',
  labels: {
    singular: 'Why BrandLift Section',
    plural: 'Why BrandLift Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}.skeleton{fill:%23e5e7eb}.skeleton-dark{fill:%23d1d5db}.border-line{stroke:%23f3f4f6;stroke-width:1.5}</style></defs><rect width="100%" height="100%" fill="%23fff"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="80" width="80" height="8" rx="4" class="skeleton-dark"/><rect x="70" y="115" width="260" height="36" rx="6" class="skeleton-dark"/><rect x="70" y="160" width="310" height="36" rx="6" class="skeleton-dark"/><rect x="70" y="205" width="270" height="36" rx="6" class="skeleton"/><rect x="70" y="250" width="250" height="36" rx="6" class="skeleton"/><path class="border-line" d="M470 80h380"/><rect x="470" y="110" width="12" height="10" rx="4" class="skeleton"/><rect x="495" y="105" width="180" height="16" rx="6" class="skeleton-dark"/><rect x="495" y="135" width="220" height="10" rx="5" class="skeleton"/><rect x="495" y="152" width="250" height="10" rx="5" class="skeleton"/><rect x="495" y="169" width="90" height="10" rx="5" class="skeleton"/><path class="border-line" d="M470 210h380"/><rect x="470" y="240" width="12" height="10" rx="4" class="skeleton"/><rect x="495" y="235" width="280" height="16" rx="6" class="skeleton-dark"/><rect x="495" y="265" width="210" height="10" rx="5" class="skeleton"/><rect x="495" y="282" width="260" height="10" rx="5" class="skeleton"/><rect x="495" y="299" width="100" height="10" rx="5" class="skeleton"/><path class="border-line" d="M470 340h380"/><rect x="470" y="370" width="12" height="10" rx="4" class="skeleton"/><rect x="495" y="365" width="240" height="16" rx="6" class="skeleton-dark"/><rect x="495" y="395" width="230" height="10" rx="5" class="skeleton"/><rect x="495" y="412" width="250" height="10" rx="5" class="skeleton"/><rect x="495" y="429" width="80" height="10" rx="5" class="skeleton"/><path class="border-line" d="M470 470h380"/></g></svg>',
  imageAltText: 'Why BrandLift block preview',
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
      required: true,
      localized: true,
    },
    {
      name: 'mutedHeading',
      type: 'text',
      label: 'Muted Headline (Second Line / Subheading)',
      localized: true,
    },
    {
      name: 'items',
      type: 'array',
      label: 'Value Propositions',
      minRows: 1,
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Number',
          admin: {
            placeholder: '01',
            description: 'Optional number (e.g. 01). If left blank, position index is used.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          localized: true,
        },
      ],
    },
  ],
}
