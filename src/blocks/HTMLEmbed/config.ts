import type { Block } from 'payload'
import { sectionIdField } from '@/fields/sectionId'

export const HTMLEmbedBlock: Block = {
  slug: 'htmlEmbed',
  dbName: 'html_emb_blk',
  interfaceName: 'HTMLEmbedBlock',
  labels: {
    singular: 'HTML Embed Block',
    plural: 'HTML Embed Blocks',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%233f3f46}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="80" width="160" height="10" rx="5" style="fill:%2327272a"/><rect x="70" y="110" width="760" height="380" rx="12" style="fill:%231d1f21;stroke:%233f3f46;stroke-width:2"/><rect x="100" y="140" width="220" height="14" rx="4" class="skeleton-bright"/><rect x="100" y="170" width="480" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="195" width="360" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="220" width="540" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="245" width="280" height="12" rx="4" class="skeleton-bright"/><rect x="100" y="290" width="420" height="14" rx="4" class="skeleton-bright"/><rect x="100" y="320" width="600" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="345" width="310" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="370" width="490" height="12" rx="4" class="skeleton-dim"/><rect x="100" y="420" width="180" height="14" rx="4" class="skeleton-bright"/></g></svg>',
  imageAltText: 'HTML Embed block preview',
  admin: {
    group: 'Embeds',
  },
  fields: [
    sectionIdField,
    {
      name: 'html',
      type: 'code',
      label: 'HTML / Embed Code',
      required: true,
      admin: {
        language: 'html',
        description:
          'Enter custom HTML, script tag, iframe, or embed code (Webflow HTML Embed style).',
        components: {
          Field: '@/components/admin/HtmlCodeEditor#HtmlCodeEditor',
        },
      },
    },
  ],
}
