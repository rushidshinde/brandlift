import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cacheTag } from 'next/cache'

// --- Global 1: global-settings ---
const GLOBAL_SETTINGS_SLUG = 'global-settings' as const
const GLOBAL_SETTINGS_DEPTH = 1

export async function getCachedGlobalSettings() {
  'use cache'
  cacheTag(`global_${GLOBAL_SETTINGS_SLUG}`)
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: GLOBAL_SETTINGS_SLUG,
    depth: GLOBAL_SETTINGS_DEPTH,
  })
}

// --- Global 2: header-nav ---
const HEADER_NAV_SLUG = 'header' as const
const HEADER_NAV_DEPTH = 1

export async function getCachedHeaderNav() {
  'use cache'
  cacheTag(`global_${HEADER_NAV_SLUG}`)
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: HEADER_NAV_SLUG,
    depth: HEADER_NAV_DEPTH,
  })
}

// --- Global 3: footer-nav ---
const FOOTER_NAV_SLUG = 'footer' as const
const FOOTER_NAV_DEPTH = 1

export async function getCachedFooterNav() {
  'use cache'
  cacheTag(`global_${FOOTER_NAV_SLUG}`)
 
  const payload = await getPayload({ config: configPromise })
 
  return await payload.findGlobal({
    slug: FOOTER_NAV_SLUG,
    depth: FOOTER_NAV_DEPTH,
  })
}