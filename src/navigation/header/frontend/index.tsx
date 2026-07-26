import { ImageMedia } from '@/components/Media/ImageMedia'
import { GlobalSetting, Header as HeaderType } from '@/payload-types'
import Link from 'next/link'
import { CMSLink } from '@/components/Link'
import { DesktopNav } from '@/navigation/header/frontend/DesktopNav'
import { MobileNav } from '@/navigation/header/frontend/MobileNav'
import { LanguageSwitcher } from '@/navigation/header/frontend/LanguageSwitcher'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import Image from 'next/image'
import { formatLocalizedUrl, type TypedLocale } from '@/utilities/locale'
import { getActiveLocale } from '@/utilities/getActiveLocale'
import { getCachedHeaderNav } from '@/utilities/getGlobals'


type HeaderProps = {
  headerData?: HeaderType
  siteSetting?: GlobalSetting
  currentLocale?: TypedLocale
}

export async function HeaderNav({ headerData: initialHeaderData, siteSetting, currentLocale }: HeaderProps = {}) {
  const activeLocale = currentLocale || (await getActiveLocale())
  const headerData: HeaderType = initialHeaderData || (await getCachedHeaderNav(activeLocale))

  if (!headerData) return null

  const { logo, navLinks, buttons, showSearchBar, logoType, logoSvgCode } = headerData
  const homeHref = formatLocalizedUrl('/', activeLocale)
  const searchAction = formatLocalizedUrl('/search', activeLocale)


  return (
    <header className="bg-[#0D1B2A] text-[#94a3b8] sticky top-0 left-0 right-0 z-50 w-full border-b border-slate-800">
      {/* Main nav bar */}
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center justify-start gap-10">
            {/* Logo */}
            <div className="shrink-0 flex items-center">
              <Link href={homeHref} className="flex items-center">
                {logoType === 'svg' && logoSvgCode ? (
                  <div
                    className="max-w-24 object-contain [&>svg]:w-full [&>svg]:h-full"
                    dangerouslySetInnerHTML={{ __html: logoSvgCode }}
                  />
                ) : logo && typeof logo === 'object' ? (
                  <ImageMedia
                    resource={logo}
                    alt={siteSetting?.general?.name || 'Brand Logo'}
                    imgClassName="w-auto h-auto max-w-24 object-contain"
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
            </div>

            {/* Center: Desktop Navigation */}
            <div className="flex-1 flex justify-center">
              <DesktopNav navLinks={navLinks} currentLocale={currentLocale} />
            </div>
          </div>

          {/* Right side: Search, Language Switcher, CTA Buttons, Mobile Menu */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Bar */}
            {showSearchBar && (
              <form action={searchAction} method="GET" className="hidden xl:flex items-center relative group">
                <Search className="absolute left-3 h-4 w-4 text-slate-400 pointer-events-none z-10" />
                <Input
                  type="search"
                  name="q"
                  placeholder="Search..."
                  className="bg-slate-800 text-white pl-10 pr-4 border-slate-700 focus-visible:ring-1 focus-visible:ring-slate-500 transition-all duration-300 w-48"
                  aria-label="Search"
                />
              </form>
            )}

            {/* Language Switcher */}
            <div className="hidden sm:flex items-center">
              <LanguageSwitcher currentLocale={currentLocale} />
            </div>

            {/* Desktop CTA Buttons */}
            {buttons && buttons.length > 0 && (
              <div className="hidden xl:flex items-center gap-3">
                {buttons.map((btn, idx) => (
                  <CMSLink key={idx} {...btn.link} locale={currentLocale} />
                ))}
              </div>
            )}

            {/* Mobile Navigation Trigger */}
            <MobileNav
              navLinks={navLinks}
              buttons={buttons}
              logo={logo}
              logoType={logoType}
              logoSvgCode={logoSvgCode}
              showSearchBar={showSearchBar}
              currentLocale={currentLocale}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
