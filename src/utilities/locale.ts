import type { Config } from '@/payload-types'

export type TypedLocale = Config['locale'] // 'en-IN' | 'en-US' | 'es-ES'

export const DEFAULT_LOCALE: TypedLocale = 'en-IN'

// Single Source of Truth for all supported locales in the application
export const SUPPORTED_LOCALES: TypedLocale[] = ['en-IN', 'en-US', 'es-ES']

// Automatically derived from SUPPORTED_LOCALES
export const NON_DEFAULT_LOCALES: TypedLocale[] = SUPPORTED_LOCALES.filter(
  (locale) => locale !== DEFAULT_LOCALE,
)

export const HAS_MULTIPLE_LOCALES: boolean = SUPPORTED_LOCALES.length > 1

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

/**
 * Helper to build canonical URL and language alternates metadata for Next.js.
 */
export function getLocalizedCanonicalAndAlternates(
  rawPath: string | null | undefined,
  currentLocale: string = DEFAULT_LOCALE,
  serverURL: string = '',
  options?: {
    pageCanonical?: string | null
    globalCanonical?: string | null
  },
): {
  canonical: string
  languages?: Record<string, string>
} {
  const pageCanonical = options?.pageCanonical?.trim()
  const globalCanonical = options?.globalCanonical?.trim()

  // 1. Determine base URL: global canonical URL (if set as absolute URL) > serverURL fallback
  let baseUrl = serverURL.replace(/\/$/, '')
  if (globalCanonical && (globalCanonical.startsWith('http://') || globalCanonical.startsWith('https://'))) {
    baseUrl = globalCanonical.replace(/\/$/, '')
  }

  // 2. Determine canonical URL (per-page override > path appended to base URL)
  let canonicalUrl = ''

  if (pageCanonical) {
    if (pageCanonical.startsWith('http://') || pageCanonical.startsWith('https://')) {
      canonicalUrl = pageCanonical
    } else {
      const normPagePath = pageCanonical.startsWith('/') ? pageCanonical : `/${pageCanonical}`
      canonicalUrl = `${baseUrl}${normPagePath}`
    }
  } else {
    let pathForClean = rawPath || '/'
    if (pathForClean.startsWith('http://') || pathForClean.startsWith('https://')) {
      try {
        const parsed = new URL(pathForClean)
        pathForClean = parsed.pathname
      } catch {
        pathForClean = '/'
      }
    }

    const cleanPath = parseLocalePath(pathForClean).cleanPath
    const activeLocale = isSupportedLocale(currentLocale) ? currentLocale : DEFAULT_LOCALE
    const canonicalPath = formatLocalizedUrl(cleanPath, activeLocale)
    canonicalUrl = `${baseUrl}${canonicalPath}`
  }

  // 3. Build language alternates
  let pathForAlternates = rawPath || '/'
  if (pathForAlternates.startsWith('http://') || pathForAlternates.startsWith('https://')) {
    try {
      const parsed = new URL(pathForAlternates)
      pathForAlternates = parsed.pathname
    } catch {
      pathForAlternates = '/'
    }
  }
  const cleanPath = parseLocalePath(pathForAlternates).cleanPath

  if (!HAS_MULTIPLE_LOCALES) {
    return {
      canonical: canonicalUrl,
    }
  }

  const languages: Record<string, string> = {}
  for (const loc of SUPPORTED_LOCALES) {
    const locPath = formatLocalizedUrl(cleanPath, loc)
    languages[loc] = `${baseUrl}${locPath}`
  }

  const defaultPath = formatLocalizedUrl(cleanPath, DEFAULT_LOCALE)
  languages['x-default'] = `${baseUrl}${defaultPath}`

  return {
    canonical: canonicalUrl,
    languages,
  }
}

export interface SitemapRouteOptions {
  cleanPath: string
  lastModified?: Date
  serverURL: string
  pageType?: string
  changeFrequency?: string
  priority?: number | string
  status?: 'Indexable' | 'Noindex'
}

export interface RawSitemapEntry {
  url: string
  lastModified?: Date
  pageType?: string
  changeFrequency?: string
  priority?: number | string
  status?: 'Indexable' | 'Noindex'
  alternates?: {
    languages?: Record<string, string>
  }
}

/**
 * Helper to generate sitemap entries for a route.
 */
export function getSitemapEntriesForRoute({
  cleanPath,
  lastModified,
  serverURL,
  pageType,
  changeFrequency,
  priority,
  status = 'Indexable',
}: SitemapRouteOptions): RawSitemapEntry[] {
  const baseUrl = serverURL.replace(/\/$/, '')
  const normCleanPath = parseLocalePath(cleanPath || '/').cleanPath

  const defaultMeta = {
    pageType: pageType || (normCleanPath === '/' ? 'Homepage' : 'Page'),
    changeFrequency: changeFrequency || (normCleanPath === '/' ? 'weekly' : 'monthly'),
    priority: priority !== undefined ? priority : (normCleanPath === '/' ? 1.0 : 0.8),
    status,
  }

  // Single locale mode: emit 1 entry for default route without alternates
  if (!HAS_MULTIPLE_LOCALES) {
    const defaultPath = formatLocalizedUrl(normCleanPath, DEFAULT_LOCALE)
    return [
      {
        url: `${baseUrl}${defaultPath}`,
        lastModified: lastModified || new Date(),
        ...defaultMeta,
      },
    ]
  }

  // Multi-locale mode: generate alternate languages mapping
  const languages: Record<string, string> = {}
  for (const loc of SUPPORTED_LOCALES) {
    const locPath = formatLocalizedUrl(normCleanPath, loc)
    languages[loc] = `${baseUrl}${locPath}`
  }
  const defaultPath = formatLocalizedUrl(normCleanPath, DEFAULT_LOCALE)
  languages['x-default'] = `${baseUrl}${defaultPath}`

  // Generate entry for each supported locale
  return SUPPORTED_LOCALES.map((loc) => {
    const locPath = formatLocalizedUrl(normCleanPath, loc)
    return {
      url: `${baseUrl}${locPath}`,
      lastModified: lastModified || new Date(),
      ...defaultMeta,
      alternates: {
        languages,
      },
    }
  })
}
