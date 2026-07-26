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
    <div className="flex flex-col gap-3">
      <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-slate-200">
        {heading}
      </h4>
      <ul className="flex flex-col gap-2">
        {links?.map((linkItem, idx) => (
          <li key={idx}>
             <CMSLink 
               {...linkItem.link} 
               locale={currentLocale}
               className="text-sm text-slate-400 hover:text-primary transition-colors" 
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
    poweredByLabel,
    poweredByUrl,
    columns,
    showCustomSocialLinks,
    copyrightStart,
    bottomPoweredByLabel,
    bottomPoweredByUrl,
    tagline,
  } = footerData

  const social = siteSetting?.social
  const homeHref = formatLocalizedUrl('/', currentLocale)

  return (
    <footer className="bg-[#0D1B2A] border-t-2 border-primary">
      {/* Main footer grid */}
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 lg:py-16">

          {/* Brand column */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link href={homeHref} className="inline-block">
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
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                {description}
              </p>
            )}

            {poweredByLabel && poweredByUrl && (
              <Link
                href={poweredByUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary/70 hover:text-primary transition-colors"
              >
                {poweredByLabel}
              </Link>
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
          {!showCustomSocialLinks && social && Object.values(social).some(Boolean) && (
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-slate-200">
                Connect
              </h4>
              <ul className="flex flex-col gap-2">
                {social.linkedin && (
                  <li>
                    <Link href={social.linkedin || '#'} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary transition-colors">LinkedIn</Link>
                  </li>
                )}
                {social.x && (
                  <li>
                    <Link href={social.x || '#'} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary transition-colors">X (Twitter)</Link>
                  </li>
                )}
                {social.facebook && (
                  <li>
                    <Link href={social.facebook || '#'} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary transition-colors">Facebook</Link>
                  </li>
                )}
                {social.instagram && (
                  <li>
                    <Link href={social.instagram || '#'} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary transition-colors">Instagram</Link>
                  </li>
                )}
                {social.youtube && (
                  <li>
                    <Link href={social.youtube || '#'} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-primary transition-colors">YouTube</Link>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <BottomBar
        copyrightStart={copyrightStart}
        bottomPoweredByLabel={bottomPoweredByLabel}
        bottomPoweredByUrl={bottomPoweredByUrl}
        tagline={tagline}
      />
    </footer>
  )
}
