import { GlobalSetting } from '@/payload-types'
import { getCachedGlobalSettings } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'
import {
  DEFAULT_LOCALE,
  HAS_MULTIPLE_LOCALES,
  SUPPORTED_LOCALES,
  type TypedLocale,
} from '@/utilities/locale'
import { cacheLife, cacheTag } from 'next/cache'

export async function getLlmsTxtContent(locale: TypedLocale = DEFAULT_LOCALE): Promise<string> {
  'use cache'
  cacheTag('llms', `llms_${locale}`)
  cacheLife('max')

  const siteSetting: GlobalSetting = await getCachedGlobalSettings(locale)
  const serverURL = getServerSideURL().replace(/\/$/, '')
  const rawContent = (siteSetting?.llms?.llmsTxt || '').trim()
  const enableLlmsFullTxt = Boolean(siteSetting?.llms?.enableLlmsFullTxt)
  const llmsFullTxtContent = (siteSetting?.llms?.llmsFullTxt || '').trim()

  // 1. Determine Title / H1
  let finalContent = rawContent
  const hasH1 = /^#\s+.+$/m.test(rawContent)

  if (!hasH1) {
    const siteTitle = siteSetting?.general?.name || 'Brandlift'
    finalContent = `# ${siteTitle}\n\n${rawContent}`.trim()
  }

  // 2. Prepare Optional Links for current locale
  const sitemapUrl = `${serverURL}/sitemap.xml`
  const optionalLinks: string[] = [`- [Sitemap](${sitemapUrl})`]

  if (enableLlmsFullTxt && llmsFullTxtContent) {
    const fullTxtUrl =
      locale === DEFAULT_LOCALE
        ? `${serverURL}/llms-full.txt`
        : `${serverURL}/${locale}/llms-full.txt`
    optionalLinks.push(`- [llms-full.txt](${fullTxtUrl})`)
  }

  // 3. Prepare Localized Resource Links for Alternate Locales
  const localizedResourceLinks: string[] = []
  if (HAS_MULTIPLE_LOCALES) {
    for (const loc of SUPPORTED_LOCALES) {
      if (loc !== locale) {
        const locLlmsTxtPath = loc === DEFAULT_LOCALE ? `${serverURL}/llms.txt` : `${serverURL}/${loc}/llms.txt`
        localizedResourceLinks.push(`- [LLMs (${loc})](${locLlmsTxtPath})`)

        if (enableLlmsFullTxt) {
          const locLlmsFullTxtPath = loc === DEFAULT_LOCALE ? `${serverURL}/llms-full.txt` : `${serverURL}/${loc}/llms-full.txt`
          localizedResourceLinks.push(`- [llms-full.txt (${loc})](${locLlmsFullTxtPath})`)
        }
      }
    }
  }

  // 4. Append ## Optional Section
  if (/^##\s+Optional/im.test(finalContent)) {
    finalContent = finalContent.replace(/(^##\s+Optional[^\n]*\n)/im, (match) => {
      return `${match}${optionalLinks.join('\n')}\n`
    })
  } else {
    finalContent += `\n\n## Optional\n\n${optionalLinks.join('\n')}`
  }

  // 5. Append ## Localized Resources Section for alternate locales
  if (localizedResourceLinks.length > 0) {
    if (/^##\s+Localized\s+Resources/im.test(finalContent)) {
      finalContent = finalContent.replace(/(^##\s+Localized\s+Resources[^\n]*\n)/im, (match) => {
        return `${match}${localizedResourceLinks.join('\n')}\n`
      })
    } else {
      finalContent += `\n\n## Localized Resources\n\n${localizedResourceLinks.join('\n')}`
    }
  }

  // 6. Append Last-Updated Timestamp
  const now = new Date()
  const formattedUtc = `${now.toISOString().replace('T', ' ').substring(0, 19)} UTC`
  finalContent += `\n\nLast-Updated: ${formattedUtc}\n`

  return finalContent
}

export async function getLlmsFullTxtContent(
  locale: TypedLocale = DEFAULT_LOCALE,
): Promise<string | null> {
  'use cache'
  cacheTag('llms-full', `llms-full_${locale}`)
  cacheLife('max')

  const siteSetting: GlobalSetting = await getCachedGlobalSettings(locale)
  const enableLlmsFullTxt = Boolean(siteSetting?.llms?.enableLlmsFullTxt)
  const content = (siteSetting?.llms?.llmsFullTxt || '').trim()

  if (!enableLlmsFullTxt || !content) {
    return null
  }

  return content
}
