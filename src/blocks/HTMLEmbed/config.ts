import type { Block } from 'payload'

export const HTMLEmbedBlock: Block = {
  slug: 'htmlEmbed',
  interfaceName: 'HTMLEmbedBlock',
  labels: {
    singular: 'HTML Embed',
    plural: 'HTML Embeds',
  },
  fields: [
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
