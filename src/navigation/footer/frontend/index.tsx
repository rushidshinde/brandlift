import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Footer, GlobalSetting } from '@/payload-types'
import { ImageMedia } from '@/components/media/imageMedia'
import { CMSLink } from '@/components/Link'

type FooterProps = {
  footerData: Footer
  siteSetting?: GlobalSetting
}

function FooterLinkColumn({
  heading,
  links,
}: {
  heading: string
  links: NonNullable<NonNullable<Footer['columns']>[number]['links']>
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
               link={linkItem.link} 
               className="text-sm text-slate-400 hover:text-primary transition-colors" 
             />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FooterNav({ footerData, siteSetting }: FooterProps) {
  if (!footerData) return null

  const year = new Date().getFullYear()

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

  return (
    <footer className="bg-[#0D1B2A] border-t-2 border-primary">
      {/* Main footer grid */}
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 lg:py-16">

          {/* Brand column */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link href="/" className="inline-block">
              {logoType === 'svg' && logoSvgCode ? (
                <div
                  className="h-10 w-auto object-contain [&>svg]:h-full [&>svg]:w-auto"
                  dangerouslySetInnerHTML={{ __html: logoSvgCode }}
                />
              ) : logo && typeof logo === 'object' ? (
                <ImageMedia
                  resource={logo}
                  alt="GCC Insights"
                  imgClassName="h-10 w-auto object-contain"
                  width={120}
                  height={40}
                  priority
                />
              ) : (
                <Image
                  src="/gcc-insights-logo.png"
                  alt="GCC Insights"
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain"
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
            <FooterLinkColumn key={idx} heading={col.heading} links={col.links || []} />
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
      <div className="w-full">
        <div className="container">
          <div className="py-4 flex flex-wrap items-center lg:justify-between justify-center gap-2 border-t border-white/10">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              {copyrightStart ? copyrightStart.replace('{year}', year.toString()) : `© ${year} GCC Insights · All rights reserved · Powered by `}
              {bottomPoweredByLabel && bottomPoweredByUrl && (
                <Link
                  href={bottomPoweredByUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-400 transition-colors underline underline-offset-2"
                >
                  {bottomPoweredByLabel}
                </Link>
              )}
            </p>
            {tagline && (
              <p className="text-xs text-primary/60 italic text-center sm:text-right">
                {tagline}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
