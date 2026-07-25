import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { revalidateCollectionCache } from '@/utilities/getCollection'
import { SUPPORTED_LOCALES, formatLocalizedUrl } from '@/utilities/locale'

/**
 * Revalidates Next.js router segment cache for all supported locale URLs of a page path.
 */
function revalidateAllLocalizedPaths(rawPath?: string | null) {
  if (!rawPath) return
  const cleanPath = rawPath === '/' ? '/' : rawPath

  for (const loc of SUPPORTED_LOCALES) {
    const locPath = formatLocalizedUrl(cleanPath, loc)
    if (locPath) {
      revalidatePath(locPath, 'page')
    }
  }
}

export const revalidatePage: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  if (doc._status === 'published') {
    req.payload.logger.info(`Revalidating page at path: ${doc.fullPath}`)
    try {
      revalidateAllLocalizedPaths(doc.fullPath)
      revalidateCollectionCache('pages', doc)
      revalidateTag('sitemap', 'max')
    } catch {
      // Ignore cache revalidation errors during static build
    }
  }

  // If the page was unpublished, revalidate previous path and tags
  if (previousDoc?._status === 'published' && doc._status !== 'published') {
    try {
      revalidateAllLocalizedPaths(previousDoc.fullPath)
      revalidateCollectionCache('pages', previousDoc)
      revalidateTag('sitemap', 'max')
    } catch {
      // Ignore cache revalidation errors
    }
  }

  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  try {
    revalidateAllLocalizedPaths(doc?.fullPath)
    revalidateCollectionCache('pages', doc)
    revalidateTag('sitemap', 'max')
  } catch {
    // Ignore cache revalidation errors
  }

  return doc
}
