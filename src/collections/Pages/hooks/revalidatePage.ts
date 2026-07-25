import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidatePage: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (req.context?.disableRevalidate) {
    return doc
  }

  if (doc._status === 'published') {
    const path = doc.fullPath === '/' ? '/' : doc.fullPath
    req.payload.logger.info(`Revalidating page at path: ${path}`)
    try {
      revalidatePath(path, 'page')
      revalidateTag('sitemap', 'max')
    } catch {
      // Ignore cache revalidation errors during static build
    }
  }

  // If the page was unpublished, revalidate previous path
  if (previousDoc?._status === 'published' && doc._status !== 'published') {
    const oldPath = previousDoc.fullPath === '/' ? '/' : previousDoc.fullPath
    try {
      revalidatePath(oldPath, 'page')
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

  const path = doc?.fullPath === '/' ? '/' : doc?.fullPath
  if (path) {
    try {
      revalidatePath(path, 'page')
      revalidateTag('sitemap', 'max')
    } catch {
      // Ignore cache revalidation errors
    }
  }

  return doc
}
