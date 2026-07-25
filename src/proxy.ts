import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { parseLocalePath, DEFAULT_LOCALE } from '@/utilities/locale'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Ignore static assets, next internal routes, admin, and api endpoints
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const { locale, cleanPath, isDefaultLocalePrefix } = parseLocalePath(pathname)

  // Redirect explicit default locale prefix (e.g. /en-IN/about -> /about)
  if (isDefaultLocalePrefix) {
    const redirectUrl = new URL(cleanPath, request.url)
    redirectUrl.search = request.nextUrl.search
    const response = NextResponse.redirect(redirectUrl, 307)
    response.cookies.set('payload_locale', DEFAULT_LOCALE, {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    })
    return response
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-payload-locale', locale)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  // Keep cookie in sync with URL locale
  response.cookies.set('payload_locale', locale, {
    path: '/',
    maxAge: 31536000,
    sameSite: 'lax',
  })

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|admin|api).*)'],
}
