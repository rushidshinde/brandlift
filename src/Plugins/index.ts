import { Plugin } from 'payload'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { getServerSideURL } from '@/utilities/getURL'
import { Page } from '@/payload-types'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { revalidateRedirects } from '@/Plugins/hooks/revalidateRedirects'
import { formatLocalizedUrl } from '@/utilities/locale'
import siteActivity from '@brandlift/payload-loggs'

import { anyone } from '@/access/anyone'
import { isEditorOrAbove } from '@/access/isEditorOrAbove'
import { isAdminOrAbove } from '@/access/isAdminOrAbove'

const generateTitle: GenerateTitle<Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | BrandLift` : 'BrandLift'
}

const generateURL: GenerateURL<Page> = ({ doc, locale }) => {
  const serverURL = getServerSideURL()
  const path = formatLocalizedUrl(doc?.fullPath || '/', locale)
  return `${serverURL}${path}`
}

export const plugins: Plugin[] = [
  siteActivity(),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  redirectsPlugin({
    collections: ['pages'],
    overrides: {
      access: {
        create: isEditorOrAbove,
        read: anyone,
        update: isEditorOrAbove,
        delete: isAdminOrAbove,
      },
      admin: {
        defaultColumns: ['from', 'to.type', 'to.reference', 'to.url'],
      },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
]