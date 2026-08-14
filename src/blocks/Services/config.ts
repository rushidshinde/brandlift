import type { Block } from 'payload'
import { link } from '@/fields/link'
import { sectionIdField } from '@/fields/sectionId'

export const Services: Block = {
  slug: 'services',
  dbName: 'srv_blk',
  interfaceName: 'ServicesBlock',
  labels: {
    singular: 'Services Section',
    plural: 'Services Sections',
  },
  imageURL: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="100%" height="100%"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%233f3f46}.skeleton{fill:%2327272a}.border-line,.skeleton-pill{stroke:%2318181b;stroke-width:1.5}.skeleton-pill{fill:none;stroke:%2327272a}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="50" width="70" height="8" rx="4" class="skeleton"/><rect x="70" y="80" width="310" height="42" rx="6" class="skeleton-bright"/><rect x="70" y="130" width="220" height="42" rx="6" class="skeleton-bright"/><rect x="70" y="180" width="130" height="42" rx="6" class="skeleton-bright"/><rect x="520" y="170" width="200" height="10" rx="5" class="skeleton"/><rect x="520" y="190" width="130" height="10" rx="5" class="skeleton"/><path class="border-line" d="M70 260h760"/><rect x="70" y="305" width="16" height="10" rx="5" class="skeleton"/><rect x="130" y="300" width="180" height="28" rx="6" class="skeleton-bright"/><rect x="520" y="300" width="250" height="10" rx="5" class="skeleton"/><rect x="520" y="320" width="220" height="10" rx="5" class="skeleton"/><rect x="520" y="350" width="60" height="22" rx="11" class="skeleton-pill"/><rect x="535" y="359" width="30" height="4" rx="2" class="skeleton"/><rect x="590" y="350" width="65" height="22" rx="11" class="skeleton-pill"/><rect x="605" y="359" width="35" height="4" rx="2" class="skeleton"/><rect x="665" y="350" width="100" height="22" rx="11" class="skeleton-pill"/><rect x="680" y="359" width="70" height="4" rx="2" class="skeleton"/><path class="border-line" d="M70 410h760"/><rect x="70" y="465" width="16" height="10" rx="5" class="skeleton"/><rect x="130" y="460" width="200" height="28" rx="6" class="skeleton-bright"/><rect x="520" y="460" width="260" height="10" rx="5" class="skeleton"/><rect x="520" y="480" width="190" height="10" rx="5" class="skeleton"/><rect x="520" y="510" width="75" height="22" rx="11" class="skeleton-pill"/><rect x="535" y="519" width="45" height="4" rx="2" class="skeleton"/><rect x="605" y="510" width="70" height="22" rx="11" class="skeleton-pill"/><rect x="620" y="519" width="40" height="4" rx="2" class="skeleton"/><rect x="685" y="510" width="95" height="22" rx="11" class="skeleton-pill"/><rect x="700" y="519" width="65" height="4" rx="2" class="skeleton"/></g></svg>',
  imageAltText: 'Services block preview',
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
      name: 'description',
      type: 'textarea',
      label: 'Section Description',
      localized: true,
    },
    {
      name: 'items',
      type: 'array',
      label: 'Services',
      minRows: 1,
      fields: [
        {
          name: 'number',
          type: 'text',
          label: 'Service Number',
          admin: {
            placeholder: '01',
            description: 'Optional custom number (e.g. 01). If left blank, position index is used.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Service Title',
          required: true,
          localized: true,
        },
        link({
          overrides: {
            name: 'link',
            label: 'Service Page Link',
          },
          appearances: false,
          sizes: false,
        }),
        {
          name: 'description',
          type: 'textarea',
          label: 'Service Description',
          localized: true,
        },
        {
          name: 'tags',
          type: 'array',
          label: 'Tags / Keywords',
          fields: [
            {
              name: 'tag',
              type: 'text',
              label: 'Tag Name',
              required: true,
              localized: true,
            },
          ],
        },
      ],
    },
  ],
}
