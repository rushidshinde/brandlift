import type { PayloadRequest } from 'payload'
import { formatLocalizedUrl } from './locale'

export function generatePreviewPath({
  slug,
  collection,
  fullPath,
  req,
}: {
  slug?: string
  collection: string
  fullPath?: string
  req?: PayloadRequest
}): string {
  const path = fullPath || (slug ? `/${slug}` : '/')
  const locale = req?.locale

  // Format path with locale if applicable
  const localizedPath = formatLocalizedUrl(path, locale)

  // Encode secret if needed for live preview draft validation
  const encodedParams = new URLSearchParams({
    slug: slug || '',
    collection,
    path: localizedPath,
  })

  return `/api/preview?${encodedParams.toString()}`
}
