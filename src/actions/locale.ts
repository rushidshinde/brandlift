'use server'

import { cookies } from 'next/headers'
import type { TypedLocale } from '@/utilities/getGlobals'

export async function setLocaleCookie(locale: TypedLocale) {
  const cookieStore = await cookies()
  cookieStore.set('payload_locale', locale, {
    path: '/',
    maxAge: 31536000,
    sameSite: 'lax',
  })
}
