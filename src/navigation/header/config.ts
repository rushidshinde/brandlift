import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { anyone } from '@/access/anyone'
import { isEditorOrAbove } from '@/access/isEditorOrAbove'
import { revalidateHeader } from '@/navigation/header/hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header Navigation',
  dbName: 'hdr',
  admin: {
    group: 'Navigation',
    description: 'Configure the site header: brand logo, navigation links, CTA buttons, and search bar visibility.',
  },
  access: {
    read: anyone,
    update: isEditorOrAbove,
  },
  hooks: {
    afterChange: [revalidateHeader],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // ── Tab 1: Branding & Settings ─────────────────────────────────
        {
          label: 'Branding',
          description: 'Brand logo and general header settings.',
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
                description: 'The brand logo displayed in the header.',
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
              name: 'showSearchBar',
              type: 'checkbox',
              label: 'Show Search Bar',
              defaultValue: true,
              admin: {
                description: 'Toggle the visibility of the search bar in the top menu.',
              },
            },
          ],
        },

        // ── Tab 2: Navigation Links (L0 – L4) ─────────────────────────
        {
          label: 'Navigation Links',
          description: 'Configure hierarchical navigation from L0 (top level) down to L4.',
          fields: [
            {
              name: 'navLinks',
              type: 'array',
              dbName: 'hdr_nav_l0',
              label: 'L0 – Top-Level Links',
              labels: {
                singular: 'L0 Link',
                plural: 'L0 Links',
              },
              maxRows: 10,
              admin: {
                initCollapsed: true,
                description: 'Top-level navigation items visible in the header bar.',
              },
              fields: [
                link({ appearances: false, dbName: 'hdr_l0_lnk', sizes: false, icons: false }),
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                  localized: true,
                  admin: {
                    description: 'Optional description shown on hover or in mega-menus.',
                  },
                },
                {
                  name: 'icon',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Icon',
                  admin: {
                    allowCreate: false,
                    description: 'Optional icon for the nav item.',
                  },
                },
                // ── L1 Children ──
                {
                  name: 'l1Items',
                  type: 'array',
                  dbName: 'hdr_nav_l1',
                  label: 'L1 – Sub-Navigation',
                  labels: {
                    singular: 'L1 Link',
                    plural: 'L1 Links',
                  },
                  maxRows: 12,
                  admin: {
                    initCollapsed: true,
                  },
                  fields: [
                    link({ appearances: false, dbName: 'hdr_l1_lnk', sizes: false, icons: false }),
                    {
                      name: 'description',
                      type: 'textarea',
                      label: 'Description',
                      localized: true,
                    },
                    {
                      name: 'icon',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Icon',
                      admin: {
                        allowCreate: false,
                      },
                    },
                    // ── L2 Children ──
                    {
                      name: 'l2Items',
                      type: 'array',
                      dbName: 'hdr_nav_l2',
                      label: 'L2 – Sub-Navigation',
                      labels: {
                        singular: 'L2 Link',
                        plural: 'L2 Links',
                      },
                      maxRows: 12,
                      admin: {
                        initCollapsed: true,
                      },
                      fields: [
                        link({ appearances: false, dbName: 'hdr_l2_lnk', sizes: false, icons: false }),
                        {
                          name: 'description',
                          type: 'textarea',
                          label: 'Description',
                          localized: true,
                        },
                        // ── L3 Children ──
                        {
                          name: 'l3Items',
                          type: 'array',
                          dbName: 'hdr_nav_l3',
                          label: 'L3 – Sub-Navigation',
                          labels: {
                            singular: 'L3 Link',
                            plural: 'L3 Links',
                          },
                          maxRows: 10,
                          admin: {
                            initCollapsed: true,
                          },
                          fields: [
                            link({ appearances: false, dbName: 'hdr_l3_lnk', sizes: false, icons: false }),
                            {
                              name: 'description',
                              type: 'textarea',
                              label: 'Description',
                              localized: true,
                            },
                            // ── L4 Children ──
                            {
                              name: 'l4Items',
                              type: 'array',
                              dbName: 'hdr_nav_l4',
                              label: 'L4 – Sub-Navigation',
                              labels: {
                                singular: 'L4 Link',
                                plural: 'L4 Links',
                              },
                              maxRows: 10,
                              admin: {
                                initCollapsed: true,
                              },
                              fields: [
                                link({ appearances: false, dbName: 'hdr_l4_lnk', sizes: false, icons: false }),
                                {
                                  name: 'description',
                                  type: 'textarea',
                                  label: 'Description',
                                  localized: true,
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        // ── Tab 3: CTA Buttons ─────────────────────────────────────────
        {
          label: 'Buttons',
          description: 'Configure CTA buttons displayed in the header.',
          fields: [
            {
              name: 'buttons',
              type: 'array',
              dbName: 'hdr_buttons',
              label: 'Header Buttons',
              labels: {
                singular: 'Button',
                plural: 'Buttons',
              },
              maxRows: 4,
              admin: {
                initCollapsed: true,
                description: 'Call-to-action buttons displayed on the right side of the header.',
              },
              fields: [
                link({
                  appearances: ['default', 'outline', 'ghost'],
                  dbName: 'hdr_btn_lnk',
                  sizes: ['default', 'sm', 'lg']
                }),
              ],
            },
          ],
        },
      ],
    },
  ],
}
