import type { CollectionBeforeValidateHook } from 'payload'
import { isRouteRestricted } from '@/utilities/restrictedRoutes'

export const segmentValidate: CollectionBeforeValidateHook = ({ data }) => {
  if (data?.segments && Array.isArray(data.segments)) {
    for (const item of data.segments) {
      if (item?.segment && isRouteRestricted(item.segment)) {
        throw new Error(
          `The segment "${item.segment}" conflicts with a reserved system route. Please choose a different segment name.`,
        )
      }
    }
  }
  return data
}
