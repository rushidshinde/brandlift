import React from 'react'
import '@/app/(frontend)/globals.css'
import { Playfair_Display, Montserrat } from 'next/font/google'
import { getCachedGlobalSettings, type TypedLocale } from '@/utilities/getGlobals'
import { GlobalSetting } from '@/payload-types'
import JsonLd from '@/utilities/jsonLd'
import { Metadata } from 'next'
import { getServerSideURL } from '@/utilities/getURL'
import { getLocalizedCanonicalAndAlternates } from '@/utilities/locale'
import { getActiveLocale } from '@/utilities/getActiveLocale'
import { AdminBar } from '@/components/AdminBar'



const fontheading = Playfair_Display({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ["normal","italic"],
  fallback: ["system-ui", "arial"],
  preload:true,
  display:'swap',
  subsets: ['latin'],
  variable: '--font-heading',
})
const fontss = Montserrat({
  weight: ["100","200","300","400","500","600","700","800","900"],
  style: ["normal","italic"],
  fallback: ["system-ui", "arial"],
  preload:true,
  display:'swap',
  subsets: ['latin'],
  variable: '--font-sans',
})


export async function generateMetadata(): Promise<Metadata> {
  const activeLocale = await getActiveLocale()
  const siteSetting: GlobalSetting = await getCachedGlobalSettings(activeLocale)
  const serverURL = getServerSideURL()
  const favicon =
    typeof siteSetting?.general?.favicon === 'object' && siteSetting?.general?.favicon?.url
      ? siteSetting?.general?.favicon?.url
      : '/favicon.ico'
  const icon16Url =
    typeof siteSetting?.general?.icon16 === 'object' && siteSetting?.general?.icon16?.url
      ? siteSetting?.general?.icon16?.url
      : ''
  const icon16MimeType =
    typeof siteSetting?.general?.icon16 === 'object' && siteSetting?.general?.icon16?.mimeType
      ? siteSetting?.general?.icon16.mimeType
      : ''
  const icon48Url =
    typeof siteSetting?.general?.icon48 === 'object' && siteSetting?.general?.icon48?.url
      ? siteSetting?.general?.icon48?.url
      : ''
  const icon48MimeType =
    typeof siteSetting?.general?.icon48 === 'object' && siteSetting?.general?.icon48?.mimeType
      ? siteSetting?.general?.icon48?.mimeType
      : ''
  const icon96Url =
    typeof siteSetting?.general?.icon96 === 'object' && siteSetting?.general?.icon96?.url
      ? siteSetting?.general?.icon96?.url
      : ''
  const icon96MimeType =
    typeof siteSetting?.general?.icon96 === 'object' && siteSetting?.general?.icon96?.mimeType
      ? siteSetting?.general?.icon96?.mimeType
      : ''
  const appleTouchIconUrl =
    typeof siteSetting?.general?.appleTouchIcon180 === 'object' &&
    siteSetting?.general?.appleTouchIcon180?.url
      ? siteSetting?.general?.appleTouchIcon180?.url
      : ''
  const appleTouchIconMimeType =
    typeof siteSetting?.general?.appleTouchIcon180 === 'object' &&
    siteSetting?.general?.appleTouchIcon180?.mimeType
      ? siteSetting?.general?.appleTouchIcon180?.mimeType
      : ''

  const ogImageObj =
    typeof siteSetting?.general?.openGraphImage === 'object' && siteSetting?.general?.openGraphImage !== null
      ? siteSetting.general.openGraphImage
      : null

  const fallbackOgImageUrl = `${serverURL}/opengraph.png`

  const ogImageUrl = ogImageObj?.url
    ? ogImageObj.url.startsWith('http')
      ? ogImageObj.url
      : `${serverURL}${ogImageObj.url}`
    : fallbackOgImageUrl

  const alternatesMetadata = getLocalizedCanonicalAndAlternates(
    '/',
    activeLocale,
    serverURL,
    {
      globalCanonical: siteSetting?.canonical,
    }
  )

  const indexRobots = typeof siteSetting?.seo?.robots?.index === 'boolean' ? siteSetting.seo.robots.index : true
  const followRobots = typeof siteSetting?.seo?.robots?.follow === 'boolean' ? siteSetting.seo.robots.follow : true
  const nocacheRobots = typeof siteSetting?.seo?.robots?.nocache === 'boolean' ? siteSetting.seo.robots.nocache : true

  const googleIndexRobots = typeof siteSetting?.seo?.googleBot?.index === 'boolean' ? siteSetting.seo.googleBot.index : true
  const googleFollowRobots = typeof siteSetting?.seo?.googleBot?.follow === 'boolean' ? siteSetting.seo.googleBot.follow : true
  const googleNoImageIndexRobots = typeof siteSetting?.seo?.googleBot?.noImageIndex === 'boolean' ? siteSetting.seo.googleBot.noImageIndex : true

  return {
    title: siteSetting?.general?.name ? siteSetting.general?.name : 'BrandLift',
    description: siteSetting?.general?.description
      ? siteSetting.general?.description
      : 'BrandLift',
    metadataBase: new URL(serverURL),
    alternates: alternatesMetadata,
    verification: {
      google: siteSetting?.seo?.googleSiteVerification
        ? siteSetting?.seo?.googleSiteVerification
        : '',
      other: {
        'facebook-domain-verification': siteSetting?.seo?.facebookSiteVerification
          ? siteSetting?.seo?.facebookSiteVerification
          : '',
      },
    },
    robots: {
      index: indexRobots,
      follow: followRobots,
      nocache: nocacheRobots,
      googleBot: {
        index: googleIndexRobots,
        follow: googleFollowRobots,
        noimageindex: googleNoImageIndexRobots,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    publisher: siteSetting?.general?.name ? siteSetting.general?.name : 'BrandLift',
    openGraph: {
      title: siteSetting?.general?.name ? siteSetting.general?.name : 'BrandLift',
      description: siteSetting?.general?.description
        ? siteSetting.general?.description
        : 'BrandLift',
      url: alternatesMetadata.canonical,
      siteName: siteSetting?.general?.name ? siteSetting.general?.name : 'BrandLift',
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: ogImageObj?.width || 1200,
              height: ogImageObj?.height || 630,
              alt: ogImageObj?.alt || siteSetting?.general?.name || 'BrandLift',
            },
          ]
        : [],
      locale: activeLocale,
      type: 'website',
    },
    icons: {
      icon: [
        {
          url: favicon,
          type: 'image/x-icon',
          sizes: '32x32',
        },
        ...(icon16Url ? [{
          url: icon16Url,
          type: icon16MimeType,
          sizes: '16x16',
        }] : []),
        ...(icon48Url ? [{
          url: icon48Url,
          type: icon48MimeType,
          sizes: '48x48',
        }] : []),
        ...(icon96Url ? [{
          url: icon96Url,
          type: icon96MimeType,
          sizes: '96x96',
        }] : []),
      ],
      ...(appleTouchIconUrl ? {
        apple: {
          url: appleTouchIconUrl,
          type: appleTouchIconMimeType,
          sizes: '180x180',
        }
      } : {}),
    },
  }
}

async function GlobalJsonLd() {
  const currentLocale = await getActiveLocale()
  const siteSetting: GlobalSetting = await getCachedGlobalSettings(currentLocale)
  const schemas = siteSetting?.seo?.schemas ?? []

  return (
    <>
      {schemas.map((schema, index) => (
        <JsonLd key={index} schema={schema.schema} name={schema.name} />
      ))}
    </>
  )
}



export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en-IN" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${fontheading.className} ${fontss.className} antialiased`}>
        <AdminBar />
        <React.Suspense fallback={null}>
          <GlobalJsonLd />
        </React.Suspense>
        {children}
      </body>
    </html>
  )
}


