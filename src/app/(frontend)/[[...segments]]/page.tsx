import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  isNonDefaultLocale,
  DEFAULT_LOCALE,
  type TypedLocale,
  getLocalizedCanonicalAndAlternates,
} from '@/utilities/locale'
import {
  getCachedCollection,
  getCachedDocumentByFullPath,
} from '@/utilities/getCollection'
import { getCachedGlobalSettings } from '@/utilities/getGlobals'
import { getEffectiveRobots } from '@/utilities/getEffectiveRobots'
import { getServerSideURL } from '@/utilities/getURL'
import type { GlobalSetting, Page } from '@/payload-types'
import { PayloadRedirects } from '@/components/PayloadRedirects'

interface PageProps {
  params: Promise<{
    segments?: string[]
  }>
}

function parseParamsSegments(segments?: string[]): {
  locale: TypedLocale
  cleanPath: string
} {
  const rawSegments = segments || []
  let locale: TypedLocale = DEFAULT_LOCALE
  let pathSegments = rawSegments

  if (rawSegments.length > 0 && isNonDefaultLocale(rawSegments[0])) {
    locale = rawSegments[0] as TypedLocale
    pathSegments = rawSegments.slice(1)
  }

  const cleanPath = pathSegments.length > 0 ? `/${pathSegments.join('/')}` : '/'
  return { locale, cleanPath }
}

export async function generateStaticParams() {
  try {
    const result = await getCachedCollection('pages', {
      select: { fullPath: true },
      limit: 1000,
      draft: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
    })

    const staticParams: Array<{ segments: string[] }> = [{ segments: [] }]

    for (const doc of result?.docs || []) {
      if (doc.fullPath && doc.fullPath !== '/') {
        const segs = doc.fullPath.split('/').filter(Boolean)
        if (segs.length > 0) {
          staticParams.push({ segments: segs })
        }
      }
    }

    return staticParams
  } catch {
    return [{ segments: [] }]
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segments } = await params
  const { locale, cleanPath } = parseParamsSegments(segments)
  const serverURL = getServerSideURL()

  const pageDoc = (await getCachedDocumentByFullPath('pages', cleanPath, {
    locale,
    draft: false,
    where: {
      _status: {
        equals: 'published',
      },
    },
  })) as Page | null

  if (!pageDoc) {
    return {}
  }

  const title = pageDoc.meta?.title || pageDoc.title || 'BrandLift'
  const description = pageDoc.meta?.description || 'BrandLift Page'
  const alternates = getLocalizedCanonicalAndAlternates(cleanPath, locale, serverURL)

  const siteSetting: GlobalSetting = await getCachedGlobalSettings()
  const effectiveRobots = getEffectiveRobots(siteSetting?.seo?.robots, pageDoc.advanced?.robots)

  return {
    title,
    description,
    alternates,
    robots: {
      index: effectiveRobots.index,
      follow: effectiveRobots.follow,
      googleBot: {
        index: effectiveRobots.index,
        follow: effectiveRobots.follow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function Pages({ params }: PageProps) {
  const { segments } = await params
  const { locale, cleanPath } = parseParamsSegments(segments)

  const pageDoc = (await getCachedDocumentByFullPath('pages', cleanPath, {
    locale,
    draft: false,
    where: {
      _status: {
        equals: 'published',
      },
    },
  })) as Page | null

  if (!pageDoc) {
    return <PayloadRedirects url={cleanPath} locale={locale} />
  }

  return (
    <main className="min-h-screen bg-[#0D1B2A] text-white">
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold mb-4">{pageDoc.title}</h1>
        <div className="flex items-center gap-4 text-sm text-slate-400 mb-8">
          <span>
            Active Locale: <strong className="text-emerald-400">{locale}</strong>
          </span>
          <span>
            Path: <strong className="text-sky-400">{cleanPath}</strong>
          </span>
        </div>

        {/* Hero Section Preview if available */}
        {pageDoc.hero && pageDoc.hero.type !== 'none' && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 mb-8">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold uppercase">
              Hero Type: {pageDoc.hero.type}
            </span>
          </div>
        )}
      </section>
    </main>
  )
}
