import type { Config } from '@/payload-types'

export type TypedLocale = Config['locale'] // 'en-IN' | 'en-US' | 'es-ES'

export const DEFAULT_LOCALE: TypedLocale = 'en-IN'
export const SUPPORTED_LOCALES: TypedLocale[] = ['en-IN', 'en-US', 'es-ES']
export const NON_DEFAULT_LOCALES: TypedLocale[] = ['en-US', 'es-ES']

export function isSupportedLocale(locale?: string | null): locale is TypedLocale {
  if (!locale) return false
  return (SUPPORTED_LOCALES as string[]).includes(locale)
}

export function isNonDefaultLocale(locale?: string | null): boolean {
  if (!locale) return false
  return (NON_DEFAULT_LOCALES as string[]).includes(locale)
}

/**
 * Parses a pathname into its locale component and clean path.
 */
export function parseLocalePath(pathname: string): {
  locale: TypedLocale
  cleanPath: string
  hasLocalePrefix: boolean
  isDefaultLocalePrefix: boolean
} {
  if (!pathname || pathname === '/') {
    return {
      locale: DEFAULT_LOCALE,
      cleanPath: '/',
      hasLocalePrefix: false,
      isDefaultLocalePrefix: false,
    }
  }

  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  const segments = normalized.split('/').filter(Boolean)
  const firstSegment = segments[0]

  if (firstSegment === DEFAULT_LOCALE) {
    const remaining = segments.slice(1).join('/')
    return {
      locale: DEFAULT_LOCALE,
      cleanPath: remaining ? `/${remaining}` : '/',
      hasLocalePrefix: true,
      isDefaultLocalePrefix: true,
    }
  }

  if (isNonDefaultLocale(firstSegment)) {
    const remaining = segments.slice(1).join('/')
    return {
      locale: firstSegment as TypedLocale,
      cleanPath: remaining ? `/${remaining}` : '/',
      hasLocalePrefix: true,
      isDefaultLocalePrefix: false,
    }
  }

  return {
    locale: DEFAULT_LOCALE,
    cleanPath: normalized,
    hasLocalePrefix: false,
    isDefaultLocalePrefix: false,
  }
}

/**
 * Helper to inspect Next.js pathname and determine the current active locale.
 */
export function getLocaleFromPathname(pathname?: string | null): TypedLocale {
  if (!pathname) return DEFAULT_LOCALE
  return parseLocalePath(pathname).locale
}

/**
 * Transforms an internal URL to include the locale prefix if the target locale is not the default locale.
 */
export function formatLocalizedUrl(url: string | null | undefined, locale?: string | null): string {
  if (!url) return ''

  // Preserve external links, anchor links, mailto, tel, protocol-relative
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('//') ||
    url.startsWith('mailto:') ||
    url.startsWith('tel:') ||
    url.startsWith('#')
  ) {
    return url
  }

  const normalizedUrl = url.startsWith('/') ? url : `/${url}`
  const { cleanPath } = parseLocalePath(normalizedUrl)

  const targetLocale = locale && isSupportedLocale(locale) ? locale : DEFAULT_LOCALE

  if (!isNonDefaultLocale(targetLocale)) {
    return cleanPath
  }

  return `/${targetLocale}${cleanPath === '/' ? '' : cleanPath}`
}
