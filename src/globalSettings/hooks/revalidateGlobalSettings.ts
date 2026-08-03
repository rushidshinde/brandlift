import type { GlobalAfterChangeHook } from 'payload'
import { revalidateTag } from 'next/cache'

export const revalidateGlobalSettings: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating global settings`)

    revalidateTag('global_global-settings', 'max')
    revalidateTag('sitemap', 'max')
    revalidateTag('robots', 'max')
    revalidateTag('llms', 'max')
    revalidateTag('llms-full', 'max')
  }
  return doc
}