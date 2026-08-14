import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { sectionIdField } from '@/fields/sectionId'

export const TableBlock: Block = {
  slug: 'table',
  dbName: 'tbl_blk',
  interfaceName: 'TableBlock',
  labels: {
    singular: 'Table Section',
    plural: 'Table Sections',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%233f3f46}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="80" width="160" height="10" rx="5" style="fill:%2327272a"/><rect x="70" y="110" width="760" height="380" rx="16" style="fill:%2318181b;stroke:%233f3f46;stroke-width:2"/><rect x="100" y="140" width="180" height="16" rx="4" class="skeleton-bright"/><rect x="300" y="140" width="180" height="16" rx="4" class="skeleton-bright"/><rect x="500" y="140" width="180" height="16" rx="4" class="skeleton-bright"/><path d="M70 175h760" style="stroke:%233f3f46;stroke-width:1.5"/><rect x="100" y="200" width="140" height="12" rx="4" class="skeleton-dim"/><rect x="300" y="200" width="150" height="12" rx="4" class="skeleton-dim"/><rect x="500" y="200" width="160" height="12" rx="4" class="skeleton-dim"/><path d="M70 235h760" style="stroke:%2327272a;stroke-width:1"/><rect x="100" y="260" width="130" height="12" rx="4" class="skeleton-dim"/><rect x="300" y="260" width="140" height="12" rx="4" class="skeleton-dim"/><rect x="500" y="260" width="120" height="12" rx="4" class="skeleton-dim"/><path d="M70 295h760" style="stroke:%2327272a;stroke-width:1"/><rect x="100" y="320" width="150" height="12" rx="4" class="skeleton-dim"/><rect x="300" y="320" width="120" height="12" rx="4" class="skeleton-dim"/><rect x="500" y="320" width="140" height="12" rx="4" class="skeleton-dim"/></g></svg>',
  imageAltText: 'Table block preview',
  admin: {
    group: 'Content',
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
      label: 'Headline / Title',
      localized: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Description / Subtitle',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Table Caption',
      localized: true,
      admin: {
        description: 'Optional caption text displayed at the bottom of the table.',
      },
    },
    {
      name: 'columns',
      type: 'array',
      label: 'Table Columns (Header)',
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Header Label (TH)',
          required: true,
          localized: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'align',
              type: 'select',
              label: 'Alignment',
              defaultValue: 'left',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Center', value: 'center' },
                { label: 'Right', value: 'right' },
              ],
            },
            {
              name: 'width',
              type: 'text',
              label: 'Width (e.g. 200px, 25%, auto)',
              admin: {
                placeholder: 'e.g. 200px or 25%',
              },
            },
            {
              name: 'fontWeight',
              type: 'select',
              label: 'Font Weight',
              defaultValue: 'medium',
              options: [
                { label: 'Normal (400)', value: 'normal' },
                { label: 'Medium (500)', value: 'medium' },
                { label: 'Semibold (600)', value: 'semibold' },
                { label: 'Bold (700)', value: 'bold' },
              ],
            },
            {
              name: 'wrapText',
              type: 'checkbox',
              label: 'Allow Text Wrap',
              defaultValue: true,
            },
          ],
        },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      label: 'Table Rows (TR)',
      fields: [
        {
          name: 'cells',
          type: 'array',
          label: 'Row Cells (TD)',
          fields: [
            {
              name: 'content',
              type: 'text',
              label: 'Cell Content',
              localized: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'align',
                  type: 'select',
                  label: 'Alignment Override',
                  admin: {
                    description: 'Leave blank to inherit column alignment',
                  },
                  options: [
                    { label: 'Inherit from Column', value: '' },
                    { label: 'Left', value: 'left' },
                    { label: 'Center', value: 'center' },
                    { label: 'Right', value: 'right' },
                  ],
                },
                {
                  name: 'fontWeight',
                  type: 'select',
                  label: 'Font Weight Override',
                  admin: {
                    description: 'Leave blank for default',
                  },
                  options: [
                    { label: 'Default (Normal)', value: '' },
                    { label: 'Normal (400)', value: 'normal' },
                    { label: 'Medium (500)', value: 'medium' },
                    { label: 'Semibold (600)', value: 'semibold' },
                    { label: 'Bold (700)', value: 'bold' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'enableFooter',
      type: 'checkbox',
      label: 'Enable Table Footer (TFOOT)',
      defaultValue: false,
    },
    {
      name: 'footerCells',
      type: 'array',
      label: 'Footer Cells',
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.enableFooter),
      },
      fields: [
        {
          name: 'content',
          type: 'text',
          label: 'Footer Cell Content',
          localized: true,
        },
        {
          name: 'fontWeight',
          type: 'select',
          label: 'Font Weight',
          defaultValue: 'semibold',
          options: [
            { label: 'Normal (400)', value: 'normal' },
            { label: 'Medium (500)', value: 'medium' },
            { label: 'Semibold (600)', value: 'semibold' },
            { label: 'Bold (700)', value: 'bold' },
          ],
        },
      ],
    },
    {
      name: 'striped',
      type: 'checkbox',
      label: 'Striped Alternating Rows',
      defaultValue: false,
    },
    {
      name: 'bordered',
      type: 'checkbox',
      label: 'Cell Borders',
      defaultValue: true,
    },
  ],
}
