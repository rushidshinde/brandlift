import type { CollectionBeforeChangeHook } from 'payload'

export const populatePublishedAt: CollectionBeforeChangeHook = ({ data, req, operation }) => {
  if (operation === 'create' || operation === 'update') {
    if (req.data && req.data._status === 'published' && !data.publishedAt) {
      return {
        ...data,
        publishedAt: new Date().toISOString(),
      }
    }
  }
  return data
}
