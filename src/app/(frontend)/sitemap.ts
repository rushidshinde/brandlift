import { GlobalSetting } from '@/payload-types'
import { getCachedGlobalSettings } from '@/utilities/getGlobals'
import { getCachedCollection } from '@/utilities/getCollection'
import { getServerSideURL } from '@/utilities/getURL'
import { getSitemapEntriesForRoute } from '@/utilities/locale'
import { staticRoutesForSitemap } from '@/utilities/staticRoutesForSitemap'
import { XMLParser } from 'fast-xml-parser'
import { SyntaxValidator } from 'fast-xml-validator'
import type { MetadataRoute } from 'next'
import { cacheLife, cacheTag } from 'next/cache'

const generateSitemap = async (): Promise<MetadataRoute.Sitemap> => {
  'use cache'
  cacheTag('sitemap')
  cacheLife('max')

  const siteSetting: GlobalSetting = await getCachedGlobalSettings()
  const serverURL = getServerSideURL()
  const autoGenerateSitemap = siteSetting?.sitemap?.autoGenerateSitemap

  if (autoGenerateSitemap) {
    const pages = await getCachedCollection('pages', {
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: {
        fullPath: true,
        updatedAt: true,
        advanced: true,
      },
      sort: 'createdAt',
    })

    const staticRoutes = (staticRoutesForSitemap || []).flatMap((route) =>
      getSitemapEntriesForRoute({
        cleanPath: route.fullPath,
        lastModified: new Date(),
        serverURL,
      }),
    )

    const pagesSitemap = (pages?.docs || [])
      .filter((doc) => doc.advanced?.robots?.index !== false)
      .flatMap((doc) =>
        getSitemapEntriesForRoute({
          cleanPath: doc.fullPath || '/',
          lastModified: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
          serverURL,
        }),
      )

    return [...pagesSitemap, ...staticRoutes]
  } else {
    const sitemapXml = siteSetting?.sitemap?.customSitemap?.xmlData ?? ''
    const sitemapData = parseSitemapXML(sitemapXml)
    return [...sitemapData]
  }
}

export default generateSitemap

function parseSitemapXML(xmlString: string): MetadataRoute.Sitemap {
  const isValid = SyntaxValidator.validate(xmlString)
  if (isValid !== true) {
    throw new Error('Invalid XML')
  }

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '',
    allowBooleanAttributes: true,
    processEntities: false,
  })

  const parsed = parser.parse(xmlString)
  const urls = parsed.urlset?.url
  if (!urls) return []
  const urlArray = Array.isArray(urls) ? urls : [urls]
  return urlArray
    .filter((entry: any) => {
      const loc = entry.loc
      if (!loc) return false
      try {
        new URL(loc)
        return true
      } catch {
        console.warn(`Invalid URL skipped: ${loc}`)
        return false
      }
    })
    .map((entry: any): MetadataRoute.Sitemap[number] => {
      const sitemapEntry: MetadataRoute.Sitemap[number] = {
        url: entry.loc,
      }
      if (entry.lastmod) {
        sitemapEntry.lastModified = entry.lastmod
      }
      if (
        entry.changefreq &&
        ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].includes(
          entry.changefreq,
        )
      ) {
        sitemapEntry.changeFrequency = entry.changefreq
      }
      if (entry.priority && !isNaN(parseFloat(entry.priority))) {
        sitemapEntry.priority = parseFloat(entry.priority)
      }
      return sitemapEntry
    })
}
