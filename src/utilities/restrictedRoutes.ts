const RESTRICTED_PATTERNS = [
  '/admin',
  '/admin/*',
  '/api',
  '/api/*',
  '/sitemap',
  '/sitemap.xml',
  '/next',
  '/next/*',
  '/media',
  '/media/*',
  '/search',
  '/robots.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/blog/*',
  '/case-study/*',
]

/**
 * Normalizes a route path string to ensure a leading slash and lowercase format.
 */
function normalizePath(path: string): string {
  const trimmed = path.trim()
  if (!trimmed) return '/'
  return trimmed.startsWith('/') ? trimmed.toLowerCase() : `/${trimmed.toLowerCase()}`
}

/**
 * Checks if a given path or segment conflicts with system-reserved routes or wildcard patterns.
 * Supports exact paths ("/admin"), single-segment checks, and nested segmented wildcards ("/blog/*", "/services/seo/*").
 */
export function isRouteRestricted(path?: string | null): boolean {
  if (!path) return false

  const normalized = normalizePath(path)

  if (normalized.endsWith('/llms.txt') || normalized.endsWith('/llms-full.txt')) {
    return true
  }

  for (const pattern of RESTRICTED_PATTERNS) {
    const normPattern = normalizePath(pattern)

    // Handle wildcard pattern e.g. "/blog/*", "/case-study/*", "/services/seo/*"
    if (normPattern.endsWith('/*')) {
      const prefix = normPattern.slice(0, -2) // e.g. "/blog" or "/services/seo"
      if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
        return true
      }
    } else {
      // Exact path or sub-path match e.g. "/admin", "/api", "/sitemap.xml"
      if (normalized === normPattern || normalized.startsWith(`${normPattern}/`)) {
        return true
      }
    }
  }

  return false
}
