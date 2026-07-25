import type { CollectionBeforeValidateHook } from 'payload'

export const formatFullPath: CollectionBeforeValidateHook = ({ data, operation }) => {
  if (operation === 'create' || operation === 'update') {
    if (!data) return data

    if (data.homepage === true) {
      data.fullPath = '/'
      return data
    }

    const slug = typeof data.slug === 'string' ? data.slug.trim() : ''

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

    data.fullPath = slug ? `/${slug}` : '/'
  }
  return data
}
