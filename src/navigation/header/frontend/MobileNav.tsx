'use client'

import React from 'react'
import { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ImageMedia } from '@/components/Media/ImageMedia'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { LanguageSwitcher } from '@/navigation/header/frontend/LanguageSwitcher'
import { formatLocalizedUrl } from '@/utilities/locale'

export function MobileNav({
  navLinks,
  buttons,
  logo,
  logoType,
  logoSvgCode,
  showSearchBar,
  currentLocale,
}: {
  navLinks: Header['navLinks']
  buttons: Header['buttons']
  logo: Header['logo']
  logoType?: Header['logoType']
  logoSvgCode?: Header['logoSvgCode']
  showSearchBar?: Header['showSearchBar']
  currentLocale?: string
}) {
  const [open, setOpen] = React.useState(false)
  const searchAction = formatLocalizedUrl('/search', currentLocale)

  return (
    <div className="xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border border-neutral-200 text-neutral-950 hover:bg-neutral-100 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="bg-white border-l border-neutral-200 text-neutral-950 overflow-y-auto w-full! max-w-[320px] sm:max-w-100 px-4"
        >
          <SheetHeader>
            <SheetTitle className="text-left text-neutral-950 mb-4 font-bold tracking-tighter text-xl">
              <span className="sr-only">Brand Logo</span>
              {logoType === 'svg' && logoSvgCode ? (
                <div
                  className="max-w-24 object-contain [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{ __html: logoSvgCode }}
                />
              ) : logo && typeof logo === 'object' ? (
                <ImageMedia
                  resource={logo}
                  alt="Brand Logo"
                  imgClassName="w-auto h-auto max-w-28 object-contain"
                  priority
                />
              ) : (
                <img
                  src="/brand_logo.svg"
                  alt="Brand Logo"
                  width={96}
                  height={54}
                  className="w-auto h-auto max-w-28 object-contain"
                />
              )}
            </SheetTitle>
            <SheetDescription className="sr-only">Mobile navigation menu</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col justify-between grow gap-6 my-4 pb-5">
            <div className="flex flex-col gap-6">
              {/* Language Switcher */}
              <div className="px-4">
                <LanguageSwitcher currentLocale={currentLocale} className="w-full justify-between" />
              </div>

              {/* Mobile Search Bar */}
              {showSearchBar && (
                <div className="flex flex-col gap-3 px-4">
                  <form action={searchAction} method="GET" className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none z-10" />
                    <Input
                      type="search"
                      name="q"
                      placeholder="Search..."
                      className="bg-neutral-100 text-neutral-950 placeholder:text-neutral-400 rounded-full pl-10 pr-4 border-neutral-200 focus-visible:ring-1 focus-visible:ring-neutral-400 w-full h-10 text-sm"
                      aria-label="Search"
                    />
                  </form>
                </div>
              )}

              {/* Nav Links */}
              <nav className="flex flex-col space-y-2 px-4">
                {navLinks?.map((l0, idx) => (
                  <div key={idx} className="border-b border-neutral-200 pb-2">
                    {l0.l1Items && l0.l1Items.length > 0 ? (
                      <details className="group">
                        <summary className="flex items-center justify-between py-2 text-base font-semibold text-neutral-950 cursor-pointer list-none">
                          <span
                            onClick={(e) => {
                              e.stopPropagation()
                              setOpen(false)
                            }}
                          >
                            <CMSLink {...l0.link} locale={currentLocale} className="hover:text-neutral-700" />
                          </span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform group-open:rotate-180 text-neutral-400"
                          >
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        </summary>
                        <div className="pl-4 pb-2 flex flex-col space-y-2 mt-2">
                          {l0.l1Items.map((l1, idx1) => (
                            <div key={idx1}>
                              {l1.l2Items && l1.l2Items.length > 0 ? (
                                <details className="group/l1">
                                  <summary className="flex items-center justify-between py-2 text-sm font-medium text-neutral-700 cursor-pointer list-none">
                                    <span
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        setOpen(false)
                                      }}
                                    >
                                      <CMSLink {...l1.link} locale={currentLocale} className="hover:text-neutral-950" />
                                    </span>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="14"
                                      height="14"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="transition-transform group-open/l1:rotate-180 text-neutral-400"
                                    >
                                      <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                  </summary>
                                  <div className="pl-4 flex flex-col space-y-2 mt-2 border-l border-neutral-200">
                                    {l1.l2Items.map((l2, idx2) => (
                                      <div key={idx2}>
                                        {l2.l3Items && l2.l3Items.length > 0 ? (
                                          <details className="group/l2">
                                            <summary className="flex items-center justify-between py-1 text-sm text-neutral-600 cursor-pointer list-none">
                                              <span
                                                onClick={(e) => {
                                                  e.stopPropagation()
                                                  setOpen(false)
                                                }}
                                              >
                                                <CMSLink
                                                  {...l2.link}
                                                  locale={currentLocale}
                                                  className="hover:text-neutral-950"
                                                />
                                              </span>
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="transition-transform group-open/l2:rotate-180 text-neutral-400"
                                              >
                                                <polyline points="6 9 12 15 18 9"></polyline>
                                              </svg>
                                            </summary>
                                            <div className="pl-4 flex flex-col space-y-2 mt-2 border-l border-neutral-200">
                                              {l2.l3Items.map((l3, idx3) => (
                                                <div key={idx3}>
                                                  {l3.l4Items && l3.l4Items.length > 0 ? (
                                                    <details className="group/l3">
                                                      <summary className="flex items-center justify-between py-1 text-sm text-neutral-500 cursor-pointer list-none">
                                                        <span
                                                          onClick={(e) => {
                                                            e.stopPropagation()
                                                            setOpen(false)
                                                          }}
                                                        >
                                                          <CMSLink
                                                            {...l3.link}
                                                            locale={currentLocale}
                                                            className="hover:text-neutral-950"
                                                          />
                                                        </span>
                                                        <svg
                                                          xmlns="http://www.w3.org/2000/svg"
                                                          width="14"
                                                          height="14"
                                                          viewBox="0 0 24 24"
                                                          fill="none"
                                                          stroke="currentColor"
                                                          strokeWidth="2"
                                                          strokeLinecap="round"
                                                          strokeLinejoin="round"
                                                          className="transition-transform group-open/l3:rotate-180 text-neutral-400"
                                                        >
                                                          <polyline points="6 9 12 15 18 9"></polyline>
                                                        </svg>
                                                      </summary>
                                                      <div className="pl-4 flex flex-col space-y-2 mt-2 border-l border-neutral-200">
                                                        {l3.l4Items.map((l4, idx4) => (
                                                          <div key={idx4} className="py-1" onClick={() => setOpen(false)}>
                                                            <CMSLink
                                                              {...l4.link}
                                                              locale={currentLocale}
                                                              className="text-sm text-neutral-500 hover:text-neutral-950"
                                                            />
                                                          </div>
                                                        ))}
                                                      </div>
                                                    </details>
                                                  ) : (
                                                    <div className="py-1" onClick={() => setOpen(false)}>
                                                      <CMSLink
                                                        {...l3.link}
                                                        locale={currentLocale}
                                                        className="text-sm text-neutral-500 hover:text-neutral-950"
                                                      />
                                                    </div>
                                                  )}
                                                </div>
                                              ))}
                                            </div>
                                          </details>
                                        ) : (
                                          <div className="py-1" onClick={() => setOpen(false)}>
                                            <CMSLink
                                              {...l2.link}
                                              locale={currentLocale}
                                              className="text-sm text-neutral-600 hover:text-neutral-950"
                                            />
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </details>
                              ) : (
                                <div className="py-2" onClick={() => setOpen(false)}>
                                  <CMSLink {...l1.link} locale={currentLocale} className="text-sm text-neutral-700 hover:text-neutral-950 font-medium" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </details>
                    ) : (
                      <div className="py-2" onClick={() => setOpen(false)}>
                        <CMSLink {...l0.link} locale={currentLocale} className="text-base font-semibold text-neutral-950 hover:text-neutral-700" />
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* CTA Buttons */}
            {buttons && buttons.length > 0 && (
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-neutral-200">
                {buttons.map((btn, idx) => (
                  <div key={idx} onClick={() => setOpen(false)}>
                    <CMSLink {...btn.link} locale={currentLocale} className="w-full justify-center rounded-full" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
