import { cookies, headers } from 'next/headers'
import { DEFAULT_LOCALE, isSupportedLocale, type TypedLocale } from '@/utilities/locale'

export async function getActiveLocale(): Promise<TypedLocale> {
  try {
    const headerList = await headers()
    const headerLocale = headerList.get('x-payload-locale') as TypedLocale
    if (isSupportedLocale(headerLocale)) {
      return headerLocale
    }
    const cookieStore = await cookies()
    const val = cookieStore.get('payload_locale')?.value as TypedLocale
    if (isSupportedLocale(val)) {
      return val
    }
  } catch {
    // Fall back during static page generation / prerender
  }
  return DEFAULT_LOCALE
}
