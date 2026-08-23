import { CodeFieldValidation, CollectionConfig, type TextFieldSingleValidation } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { isEditorOrAbove } from '@/access/isEditorOrAbove'
import { isAdminOrAbove } from '@/access/isAdminOrAbove'
import { anyone } from '@/access/anyone'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { revalidatePageDelete, revalidatePage } from '@/collections/Pages/hooks/revalidatePage'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { formatFullPath } from '@/collections/Pages/hooks/formatFullPath'
import { segmentValidate } from '@/collections/Pages/hooks/segmentValidate'
import { setHomepage } from '@/collections/Pages/hooks/setHomepage'
import { isRouteRestricted } from '@/utilities/restrictedRoutes'
import { livePreviewBreakpoints } from '@/collections/Pages/previewBreakpoints'
import { Content } from '@/blocks/Content/config'
import { HighImpactHero } from '@/heros/HighImpact/config'
import { MediumImpactHero } from '@/heros/MediumImpact/config'
import { LowImpactHero } from '@/heros/LowImpact/config'
import { SliderHero } from '@/heros/SliderHero/config'
import { BrandLiftHero } from '@/heros/BrandLiftHero/config'
import { AboutHero } from '@/heros/AboutHero/config'
import { ServicesHero } from '@/heros/ServicesHero/config'
import { TrustedBy } from '@/blocks/TrustedBy/config'
import { About } from '@/blocks/About/config'
import { Services } from '@/blocks/Services/config'
import { WhyBrandLift } from '@/blocks/WhyBrandLift/config'
import { WhyChooseUs } from '@/blocks/WhyChooseUs/config'
import { Process } from '@/blocks/Process/config'
import { Process2 } from '@/blocks/Process2/config'
import { Stats } from '@/blocks/Stats/config'
import { Testimonials } from '@/blocks/Testimonials/config'
import { FAQ } from '@/blocks/FAQ/config'
import { FinalCTA } from '@/blocks/FinalCTA/config'
import { FinalCTA2 } from '@/blocks/FinalCTA2/config'
import { Timeline } from '@/blocks/Timeline/config'
import { MissionVision } from '@/blocks/MissionVision/config'
import { CoreValues } from '@/blocks/CoreValues/config'
import { Leadership } from '@/blocks/Leadership/config'
import { HTMLEmbedBlock } from '@/blocks/HTMLEmbed/config'
import { TableBlock } from '@/blocks/Table/config'


export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  access: {
    create: isEditorOrAbove,
    read: anyone,
    update: isEditorOrAbove,
    delete: isAdminOrAbove,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    fullPath: true,
  },
  admin: {
    defaultColumns: ['title', '_status', 'fullPath', 'homepage', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => {
        return generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'pages',
          fullPath: typeof data?.fullPath === 'string' ? data.fullPath : '',
          req,
        })
      },
      breakpoints: livePreviewBreakpoints,
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'pages',
        fullPath: typeof data?.fullPath === 'string' ? data.fullPath : '',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [AboutHero, BrandLiftHero, ServicesHero, HighImpactHero, MediumImpactHero, LowImpactHero, SliderHero, Content, TrustedBy, About, Services, WhyBrandLift, WhyChooseUs, Process, Process2, Stats, Testimonials, FAQ, FinalCTA, FinalCTA2, Timeline, MissionVision, CoreValues, Leadership, HTMLEmbedBlock, TableBlock],
              localized: true,
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
        },
        {
          label: 'SEO',
          name: 'meta',
          localized: true,
          fields: [
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaDescriptionField({}),
            MetaImageField({
              relationTo: 'media',
            }),
          ],
        },
        {
          label: 'Advanced',
          name: 'advanced',
          fields: [
            {
              name: 'schemas',
              type: 'array',
              label: 'JSON-LD Schema Markup',
              admin: {
                description: 'Add structured data markup for search engines. Each schema should be valid JSON-LD.',
              },
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  label: 'Schema Name',
                  required: true,
                  admin: {
                    description: "Descriptive name for this schema (e.g., 'Organization', 'Article', 'Product')",
                  },
                },
                {
                  name: 'schema',
                  type: 'code',
                  label: 'JSON-LD Code',
                  required: true,
                  localized: true,
                  admin: {
                    language: 'json',
                    description: 'Valid JSON-LD structured data markup',
                  },
                  validate: ((val) => {
                    if (!val) return 'Schema code is required'
                    try {
                      const parsed = JSON.parse(val)
                      if (!parsed['@context']) {
                        return 'JSON-LD must include @context property'
                      }
                      if (!parsed['@type']) {
                        return 'JSON-LD must include @type property'
                      }
                      return true
                    } catch {
                      return 'Invalid JSON format. Please check your syntax.'
                    }
                  }) as CodeFieldValidation,
                },
              ],
            },
            {
              name: 'robots',
              type: 'group',
              admin: {
                description: 'Controls how search engines crawl and index this page.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'index',
                      type: 'checkbox',
                      defaultValue: true,
                      required: true,
                    },
                    {
                      name: 'follow',
                      type: 'checkbox',
                      defaultValue: true,
                      required: true,
                    },
                  ],
                },
              ],
            },
            {
              name: 'canonical',
              type: 'text',
              label: 'Canonical URL',
              localized: true,
              admin: {
                placeholder: 'https://',
              },
              validate: ((value) => {
                if (value) {
                  try {
                    const parsed = new URL(value)
                    const isHttps = parsed.protocol === 'https:'
                    return isHttps ? true : 'Only secure URLs are allowed. Use https://'
                  } catch {
                    return 'Invalid URL'
                  }
                }
                return true
              }) as TextFieldSingleValidation,
              hooks: {
                beforeChange: [
                  ({ value }) => {
                    if (typeof value === 'string' && value) {
                      return value.endsWith('/') ? value.slice(0, -1) : value
                    }
                    return value
                  },
                ],
              },
            },
            {
              name: 'navigation',
              label: 'Navigation Settings',
              type: 'group',
              fields: [
                {
                  name: 'disableHeader',
                  type: 'checkbox',
                  required: true,
                  defaultValue: false,
                  label: 'Disable Header',
                  admin: {
                    description: 'Check this to disable the Header Navigation Menu on page',
                  },
                },
                {
                  name: 'disableFooter',
                  type: 'checkbox',
                  required: true,
                  defaultValue: false,
                  label: 'Disable Footer',
                  admin: {
                    description: 'Check this to disable the Footer Navigation Menu on page',
                  },
                },
              ],
            },
            {
              name: 'announcementBar',
              label: 'Announcement Bar Settings',
              type: 'group',
              fields: [
                {
                  name: 'enableAnnouncementBar',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Enable Announcement Bar',
                  admin: {
                    description:
                      'Check this box to show a top announcement bar above the header navigation on this page.',
                  },
                },
                {
                  name: 'content',
                  type: 'richText',
                  label: 'Announcement Content',
                  localized: true,
                  admin: {
                    condition: (_, siblingData) => Boolean(siblingData?.enableAnnouncementBar),
                    description: 'Enter your announcement text and inline link using the editor.',
                  },
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => [
                      ...rootFeatures,
                      FixedToolbarFeature(),
                      InlineToolbarFeature(),
                    ],
                  }),
                },
                {
                  name: 'theme',
                  type: 'select',
                  label: 'Bar Theme',
                  defaultValue: 'dark',
                  options: [
                    { label: 'Dark (Dark Background, White Text)', value: 'dark' },
                    { label: 'Light (Light Background, Dark Text)', value: 'light' },
                  ],

                  admin: {
                    condition: (_, siblingData) => Boolean(siblingData?.enableAnnouncementBar),
                  },
                },
              ],
            },
          ],
        },
      ],

    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'segments',
      type: 'array',
      label: 'URL Segments',
      minRows: 1,
      admin: {
        position: 'sidebar',
        description:
          'Each segment represents a part of the URL path. For example: ["services", "seo"] creates /services/seo',
        condition: (_, { homepage } = {}) => !homepage,
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'segment',
          type: 'text',
          required: true,
          hooks: {
            beforeValidate: [
              ({ value, operation }) => {
                if (value && (operation === 'create' || operation === 'update')) {
                  return value
                    .toLowerCase()
                    .replace(/[^a-z0-9-]/g, '-')
                    .replace(/-+/g, '-')
                    .replace(/^-|-$/g, '')
                }
              },
            ],
          },
        },
      ],
    },
    slugField(),
    {
      name: 'fullPath',
      type: 'text',
      unique: true,
      required: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Auto-generated full path from segments and slug',
      },
      validate: ((value) => {
        if (value && isRouteRestricted(value)) {
          return `The path conflicts with reserved routes. Please use different segments or slug.`
        }
        return true
      }) as TextFieldSingleValidation,
    },
    {
      name: 'homepage',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      label: 'Set as Homepage',
      admin: {
        description:
          'Check this to make this page the homepage. Only one page can be the homepage.',
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeValidate: [segmentValidate, formatFullPath],
    beforeChange: [populatePublishedAt, setHomepage],
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}