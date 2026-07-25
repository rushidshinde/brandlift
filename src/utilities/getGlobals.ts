import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cacheLife, cacheTag } from 'next/cache'
import type { Config } from '@/payload-types'

export type TypedLocale = Config['locale']

// --- Global 1: global-settings ---
const GLOBAL_SETTINGS_SLUG = 'global-settings' as const

export async function getCachedGlobalSettings(locale: TypedLocale = 'en-IN', GLOBAL_SETTINGS_DEPTH: number = 1) {
  'use cache'
  cacheTag(`global_${GLOBAL_SETTINGS_SLUG}_${locale}`)
  cacheLife('max')
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: GLOBAL_SETTINGS_SLUG,
    depth: GLOBAL_SETTINGS_DEPTH,
    locale,
  })
}

// --- Global 2: header-nav ---
const HEADER_NAV_SLUG = 'header' as const

export async function getCachedHeaderNav(locale: TypedLocale = 'en-IN', HEADER_NAV_DEPTH: number = 1) {
  'use cache'
  cacheTag(`global_${HEADER_NAV_SLUG}_${locale}`)
  cacheLife('max')
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: HEADER_NAV_SLUG,
    depth: HEADER_NAV_DEPTH,
    locale,
  })
}

// --- Global 3: footer-nav ---
const FOOTER_NAV_SLUG = 'footer' as const

export async function getCachedFooterNav(locale: TypedLocale = 'en-IN', FOOTER_NAV_DEPTH: number = 1) {
  'use cache'
  cacheTag(`global_${FOOTER_NAV_SLUG}_${locale}`)
  cacheLife('max')
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: FOOTER_NAV_SLUG,
    depth: FOOTER_NAV_DEPTH,
    locale,
  })
}