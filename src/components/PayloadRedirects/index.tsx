import type React from 'react'
import type { Page, Redirect } from '@/payload-types'

import { getCachedCollection, getCachedDocumentById } from '@/utilities/getCollection'
import { formatLocalizedUrl, parseLocalePath, type TypedLocale } from '@/utilities/locale'
import { notFound, redirect } from 'next/navigation'

interface Props {
  disableNotFound?: boolean
  url: string
  locale?: TypedLocale
}

/* This component helps us with SSR based dynamic redirects with full localization support */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url, locale }) => {
  const { locale: parsedLocale, cleanPath } = parseLocalePath(url)
  const activeLocale = locale || parsedLocale

  const redirectsRes = await getCachedCollection('redirects', {
    limit: 1000,
    pagination: false,
    locale: activeLocale,
  })

  const redirects = (redirectsRes?.docs || []) as Redirect[]

  const localizedFrom = formatLocalizedUrl(cleanPath, activeLocale)

  const redirectItem = redirects.find(
    (r) => r.from === url || r.from === cleanPath || r.from === localizedFrom,
  )

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(formatLocalizedUrl(redirectItem.to.url, activeLocale))
    }

    let rawRedirectUrl: string = ''

    if (
      typeof redirectItem.to?.reference?.value === 'string' ||
      typeof redirectItem.to?.reference?.value === 'number'
    ) {
      const collection = redirectItem.to.reference.relationTo
      const id = redirectItem.to.reference.value

      const document = (await getCachedDocumentById(collection, id, {
        locale: activeLocale,
      })) as Page | null

      if (document) {
        rawRedirectUrl =
          document.fullPath ||
          (document.slug ? `${collection !== 'pages' ? `/${collection}` : ''}/${document.slug}` : '')
      }
    } else {
      const value = redirectItem.to?.reference?.value
      const collection = redirectItem.to?.reference?.relationTo
      if (value && typeof value === 'object') {
        const pageDoc = value as Page
        rawRedirectUrl =
          pageDoc.fullPath ||
          (pageDoc.slug ? `${collection !== 'pages' ? `/${collection}` : ''}/${pageDoc.slug}` : '')
      }
    }

    if (rawRedirectUrl) {
      const finalRedirectUrl = formatLocalizedUrl(rawRedirectUrl, activeLocale)
      redirect(finalRedirectUrl)
    }
  }

  if (disableNotFound) return null

  notFound()
}
