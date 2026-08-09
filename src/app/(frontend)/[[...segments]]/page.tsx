import React, { Fragment, Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Loader } from '@/components/Loader'
import { HeaderNav } from '@/navigation/header/frontend'
import { FooterNav } from '@/navigation/footer/frontend'
import { AnnouncementBar } from '@/components/AnnouncementBar'
import { RenderBlocks } from '@/blocks/RenderBlocks'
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
import type { GlobalSetting, Media, Page } from '@/payload-types'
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
  const { isEnabled: draft } = await draftMode()

  const pageDoc = (await getCachedDocumentByFullPath('pages', cleanPath, {
    locale,
    draft
  })) as Page | null

  if (!pageDoc) {
    return {}
  }

  const title = pageDoc.meta?.title || pageDoc.title || 'BrandLift'
  const description = pageDoc.meta?.description || 'BrandLift Page'
  const siteSetting: GlobalSetting = await getCachedGlobalSettings()
  const effectiveRobots = getEffectiveRobots(siteSetting?.seo?.robots, pageDoc.advanced?.robots)

  const alternates = getLocalizedCanonicalAndAlternates(cleanPath, locale, serverURL, {
    pageCanonical: pageDoc.advanced?.canonical,
    globalCanonical: siteSetting?.canonical,
  })

  const pageMetaImageObj =
    typeof pageDoc.meta?.image === 'object' && pageDoc.meta?.image !== null
      ? (pageDoc.meta.image as Media)
      : null

  const globalOgImageObj =
    typeof siteSetting?.general?.openGraphImage === 'object' && siteSetting?.general?.openGraphImage !== null
      ? siteSetting.general.openGraphImage
      : null

  const fallbackOgImageUrl = `${serverURL}/opengraph.png`

  const ogImageUrl = pageMetaImageObj?.url
    ? pageMetaImageObj.url.startsWith('http')
      ? pageMetaImageObj.url
      : `${serverURL}${pageMetaImageObj.url}`
    : globalOgImageObj?.url
    ? globalOgImageObj.url.startsWith('http')
      ? globalOgImageObj.url
      : `${serverURL}${globalOgImageObj.url}`
    : fallbackOgImageUrl

  const ogImageAlt = pageMetaImageObj?.alt || globalOgImageObj?.alt || title
  const ogImageWidth = pageMetaImageObj?.width || globalOgImageObj?.width || 1200
  const ogImageHeight = pageMetaImageObj?.height || globalOgImageObj?.height || 630
  const siteName = siteSetting?.general?.name || 'BrandLift'

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
          width: ogImageWidth,
          height: ogImageHeight,
        },
      ],
      locale,
      type: 'website',
    },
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

async function PageContent({ locale, cleanPath }: { locale: TypedLocale; cleanPath: string }) {
  const { isEnabled: draft } = await draftMode()

  const pageDoc = (await getCachedDocumentByFullPath('pages', cleanPath, {
    locale,
    draft,
  })) as Page | null

  if (!pageDoc) {
    return <PayloadRedirects url={cleanPath} locale={locale} />
  }

  const disableHeader = pageDoc.advanced?.navigation?.disableHeader
  const disableFooter = pageDoc.advanced?.navigation?.disableFooter
  const announcementBar = pageDoc.advanced?.announcementBar
  const showAnnouncementBar = Boolean(announcementBar?.enableAnnouncementBar && announcementBar?.content)

  return (
    <Fragment>
      {showAnnouncementBar && (
        <AnnouncementBar
          content={announcementBar?.content}
          theme={announcementBar?.theme}
        />
      )}
      {!disableHeader && <HeaderNav currentLocale={locale} />}
      <main className="min-h-screen">
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={pageDoc.layout} />
      </main>
      {!disableFooter && <FooterNav currentLocale={locale} />}
    </Fragment>
  )
}


export default async function Pages({ params }: PageProps) {
  const { segments } = await params
  const { locale, cleanPath } = parseParamsSegments(segments)

  return (
    <Suspense fallback={<Loader />}>
      <PageContent locale={locale} cleanPath={cleanPath} />
    </Suspense>
  )
}


