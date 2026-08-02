import type { CollectionBeforeValidateHook } from 'payload'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

export const formatFullPath: CollectionBeforeValidateHook = ({ data, operation }) => {
  if (operation === 'create' || operation === 'update') {
    if (!data) return data

    if (data.homepage === true) {
      data.fullPath = '/'
      return data
    }

    let slug = typeof data.slug === 'string' ? data.slug.trim() : ''

    // If slug is not set yet, auto-derive from title if available
    if (!slug && typeof data.title === 'string' && data.title.trim()) {
      slug = formatSlug(data.title.trim())
      data.slug = slug
    }

    if (data.segments && Array.isArray(data.segments) && data.segments.length > 0) {
      const segmentPath = data.segments
        .map((item: any) => (typeof item?.segment === 'string' ? item.segment.trim() : ''))
        .filter(Boolean)
        .join('/')

      if (segmentPath) {
        data.fullPath = slug ? `/${segmentPath}/${slug}` : `/${segmentPath}`
        return data
      }
    }

    if (slug) {
      data.fullPath = `/${slug}`
    } else {
      data.fullPath = `/page-${Date.now()}`
    }
  }
  return data
}
