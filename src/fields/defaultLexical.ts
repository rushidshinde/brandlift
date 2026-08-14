import type { CollectionSlug, TextFieldSingleValidation } from 'payload'
import {
  BlocksFeature,
  LinkFeature,
  lexicalEditor,
  type LinkFields,
} from '@payloadcms/richtext-lexical'
import { HTMLEmbedBlock } from '@/blocks/HTMLEmbed/config'
import { YouTubeBlock } from '@/blocks/YouTube/config'
import { RichTextTableBlock } from '@/blocks/Table/config'

export const ALLOWED_INTERNAL_LINK_COLLECTIONS: CollectionSlug[] = ['pages']

export const getCustomLinkFeature = (
  enabledCollections: CollectionSlug[] = ALLOWED_INTERNAL_LINK_COLLECTIONS,
) =>
  LinkFeature({
    enabledCollections,
    fields: ({ defaultFields }) => {
      const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
        if ('name' in field && field.name === 'url') return false
        return true
      })

      return [
        ...defaultFieldsWithoutUrl,
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (_data, siblingData) => siblingData?.linkType !== 'internal',
          },
          label: ({ t }) => t('fields:enterURL'),
          required: true,
          validate: ((value, options) => {
            if ((options?.siblingData as LinkFields)?.linkType === 'internal') {
              return true
            }
            return value ? true : 'URL is required'
          }) as TextFieldSingleValidation,
        },
      ]
    },
  })

export const defaultLexical = lexicalEditor({
  features: ({ defaultFeatures }) => {
    const disabledKeys = ['link', 'relationship', 'checklist', 'checkList']
    return [
      ...defaultFeatures.filter((feature) => !disabledKeys.includes(feature.key)),
      getCustomLinkFeature(),
      BlocksFeature({
        blocks: [HTMLEmbedBlock, YouTubeBlock, RichTextTableBlock],
      }),
    ]
  },
})
