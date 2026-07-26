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
  let path = fullPath || (slug ? `/${slug}` : '/')
  if (slug === 'homepage' || slug === 'home' || fullPath === '/') {
    path = '/'
  }

  const locale = req?.locale

  // Format path with locale if applicable
  const localizedPath = formatLocalizedUrl(path, locale)

  const secret = process.env.PREVIEW_SECRET || process.env.PAYLOAD_SECRET || 'YOUR_SECRET_KEY'

  // Encode secret if needed for live preview draft validation
  const encodedParams = new URLSearchParams({
    slug: slug || '',
    collection,
    path: localizedPath,
    previewSecret: secret,
  })

  return `/next/preview?${encodedParams.toString()}`
}

