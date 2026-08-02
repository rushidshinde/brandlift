import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { anyone } from '@/access/anyone'
import { isEditorOrAbove } from '@/access/isEditorOrAbove'
import { revalidateFooter } from '@/navigation/footer/hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer Navigation',
  dbName: 'ftr',
  admin: {
    group: 'Navigation',
    description: 'Configure the site footer: brand info, navigation columns, and bottom bar.',
  },
  access: {
    read: anyone,
    update: isEditorOrAbove,
  },
  hooks: {
    afterChange: [revalidateFooter],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // ── Tab 1: Brand Info ──────────────────────────────────────────
        {
          label: 'Brand Info',
          description: 'Brand logo and description in the footer.',
          fields: [
            {
              name: 'logoType',
              type: 'radio',
              label: 'Logo Type',
              options: [
                { label: 'Image Upload', value: 'image' },
                { label: 'Raw SVG Code', value: 'svg' },
              ],
              defaultValue: 'image',
              admin: {
                layout: 'horizontal',
                description: 'Choose whether to use an uploaded image or raw SVG code for the brand logo.',
              },
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              required: true,
              label: 'Brand Logo Image',
              admin: {
                allowCreate: false,
                description: 'The brand logo displayed in the footer.',
                condition: (data) => data?.logoType !== 'svg',
              },
            },
            {
              name: 'logoSvgCode',
              type: 'code',
              label: 'SVG Code',
              required: true,
              admin: {
                language: 'html',
                description: 'Paste your raw SVG code here. Make sure it contains valid SVG markup.',
                condition: (data) => data?.logoType === 'svg',
                components: {
                  Field: '@/components/admin/SvgCodeEditor#SvgCodeEditor',
                },
              },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Brand Description',
              required: true,
              localized: true,
            },
          ],
        },
        
        // ── Tab 2: Navigation Columns ─────────────────────────────────
        {
          label: 'Link Columns',
          description: 'Configure the link columns (Quick Links, Content Pillars, Connect, etc.)',
          fields: [
            {
              name: 'columns',
              type: 'array',
              dbName: 'ftr_cols',
              label: 'Navigation Columns',
              labels: {
                singular: 'Column',
                plural: 'Columns',
              },
              maxRows: 3,
              admin: {
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  required: true,
                  localized: true,
                },
                {
                  name: 'links',
                  type: 'array',
                  label: 'Links',
                  labels: {
                    singular: 'Link',
                    plural: 'Links',
                  },
                  maxRows: 10,
                  admin: {
                    initCollapsed: true,
                  },
                  fields: [
                    link({ appearances: false, dbName: 'ftr_col_lnk', sizes: false, icons: false }),
                  ],
                },
              ],
            },
            {
              name: 'showCustomSocialLinks',
              type: 'checkbox',
              label: 'Show Custom Social Links',
              defaultValue: false,
              admin: {
                description: 'If enabled, global default social links are hidden so you can manually create a custom Link Column for them instead.',
              },
            },
          ],
        },

        // ── Tab 3: Bottom Bar ─────────────────────────────────────────
        {
          label: 'Bottom Bar',
          description: 'Copyright, developer credit, and legal links.',
          fields: [
            {
              name: 'copyrightStart',
              type: 'text',
              label: 'Copyright Prefix',
              defaultValue: '© {year} BrandLift. All rights reserved.',
              localized: true,
            },
            {
              name: 'developedByLabel',
              type: 'text',
              label: 'Developed By Label',
              defaultValue: 'Rushikesh Shinde',
              localized: true,
            },
            {
              name: 'developedByUrl',
              type: 'text',
              label: 'Developed By URL',
              defaultValue: 'https://rushideshinde.webflow.io/',
              localized: true,
            },
            {
              name: 'legalLinks',
              type: 'array',
              dbName: 'ftr_legal_links',
              label: 'Legal Links',
              labels: {
                singular: 'Link',
                plural: 'Links',
              },
              admin: {
                initCollapsed: true,
              },
              fields: [
                link({ appearances: false, dbName: 'ftr_legal_lnk', sizes: false, icons: false }),
              ],
            },
          ],
        },
      ],
    },
  ],
}
