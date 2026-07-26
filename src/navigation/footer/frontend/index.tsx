import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Footer, GlobalSetting } from '@/payload-types'
import { ImageMedia } from '@/components/Media/ImageMedia'
import { CMSLink } from '@/components/Link'
import BottomBar from '@/navigation/footer/component/bottomBar'
import { formatLocalizedUrl, type TypedLocale } from '@/utilities/locale'
import { getActiveLocale } from '@/utilities/getActiveLocale'
import { getCachedFooterNav, getCachedGlobalSettings } from '@/utilities/getGlobals'

type FooterProps = {
  footerData?: Footer
  siteSetting?: GlobalSetting
  currentLocale?: TypedLocale | string
}

function FooterLinkColumn({
  heading,
  links,
  currentLocale,
}: {
  heading: string
  links: NonNullable<NonNullable<Footer['columns']>[number]['links']>
  currentLocale?: string
}) {
  return (
    <div>
      <p className="mb-5 text-sm font-medium text-white/40">
        {heading}
      </p>
      <ul className="flex flex-col gap-3">
        {links?.map((linkItem, idx) => (
          <li key={idx}>
             <CMSLink 
               {...linkItem.link} 
               locale={currentLocale}
               className="text-white" 
             />
          </li>
        ))}
      </ul>
    </div>
  )
}

export async function FooterNav({
  footerData: initialFooterData,
  siteSetting: initialSiteSetting,
  currentLocale,
}: FooterProps = {}) {
  const activeLocale = (currentLocale as TypedLocale) || (await getActiveLocale())
  const footerData: Footer = initialFooterData || (await getCachedFooterNav(activeLocale))
  const siteSetting: GlobalSetting = initialSiteSetting || (await getCachedGlobalSettings(activeLocale))

  if (!footerData) return null

  const {
    logoType,
    logo,
    logoSvgCode,
    description,
    columns,
    showCustomSocialLinks,
    copyrightStart,
    developedByLabel,
    developedByUrl,
    legalLinks,
  } = footerData

  const social = siteSetting?.social
  const homeHref = formatLocalizedUrl('/', currentLocale)

  return (
    <footer className="bg-neutral-950 text-white">
      {/* Main footer grid */}
      <div className="container">
        <div className="border-t border-white/10 py-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-4">

            {/* Brand column */}
            <div className="flex flex-col lg:col-span-2">
              {/* Logo */}
              <Link href={homeHref} className="inline-block text-3xl font-bold tracking-tighter text-white">
                {logoType === 'svg' && logoSvgCode ? (
                  <div
                    className="h-10 object-contain [&>svg]:w-auto"
                    dangerouslySetInnerHTML={{ __html: logoSvgCode }}
                  />
                ) : logo && typeof logo === 'object' ? (
                  <ImageMedia
                    resource={logo}
                    alt={siteSetting?.general?.name || 'Brand Logo'}
                    imgClassName="h-10 w-auto object-contain"
                    priority
                  />
                ) : (
                  <Image
                    src="/brand_logo.svg"
                    alt="Brand Logo"
                    width={233}
                    height={56}
                    className="w-auto h-auto max-w-24 object-contain"
                  />
                )}
              </Link>

              {description && (
                <p className="mt-6 max-w-sm leading-7 text-sm text-white/50">
                  {description}
                </p>
              )}
            </div>

            {/* Link columns */}
            {columns?.map((col, idx) => (
              <FooterLinkColumn
                key={idx}
                heading={col.heading}
                links={col.links || []}
                currentLocale={currentLocale}
              />
            ))}

            {/* Social Links from Global Settings */}
            {!showCustomSocialLinks && social?.links && social.links.length > 0 && (
              <div>
                <p className="mb-5 text-sm font-medium text-white/40">
                  Connect
                </p>
                <ul className="flex flex-col gap-3">
                  {social.links.map((item, idx) => (
                    <li key={idx}>
                      <CMSLink
                        {...item.link}
                        locale={currentLocale}
                        className="text-white"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom bar */}
          <BottomBar
            copyrightStart={copyrightStart}
            developedByLabel={developedByLabel}
            developedByUrl={developedByUrl}
            legalLinks={legalLinks}
            currentLocale={currentLocale}
          />
        </div>
      </div>
    </footer>
  )
}
