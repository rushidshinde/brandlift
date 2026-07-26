import React, { Fragment } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeaderNav } from '@/navigation/header/frontend'
import { FooterNav } from '@/navigation/footer/frontend'
import { getCachedGlobalSettings } from '@/utilities/getGlobals'
import { formatLocalizedUrl } from '@/utilities/locale'
import { getActiveLocale } from '@/utilities/getActiveLocale'
import type { GlobalSetting } from '@/payload-types'


export default async function NotFound() {
  const activeLocale = await getActiveLocale()
  const siteSetting: GlobalSetting = await getCachedGlobalSettings(activeLocale)

  const heading = siteSetting?.notFound?.heading || 'Page Not Found'
  const description = siteSetting?.notFound?.description || 'This page appears to be missing.'
  const buttonLabel = siteSetting?.notFound?.buttonLabel || 'Return to Homepage'
  const homepageUrl = formatLocalizedUrl('/', activeLocale)

  return (
    <Fragment>
      <HeaderNav currentLocale={activeLocale} />
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-18rem)] bg-white/90 backdrop-blur-xl relative overflow-hidden py-24">
        {/* Decorative background gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 md:w-150 md:h-150 bg-primary/10 blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />

        <div className="container relative z-10 flex flex-col items-center text-center px-4">
          {/* Stylized 404 */}
          <h1 className="text-[7rem] sm:text-[9rem] md:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-primary/90 to-primary/10 leading-none drop-shadow-2xl select-none">
            404
          </h1>

          {/* Main Content */}
          <div className="space-y-4 max-w-2xl -mt-6 md:-mt-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-950">
              {heading}
            </h2>
            <p className="text-neutral-600 text-base md:text-lg lg:text-xl font-medium max-w-xl mx-auto leading-relaxed">
              {description}
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
            <Button
              asChild
              size="lg"
              className="h-12 px-8 rounded-md text-base font-semibold gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
            >
              <Link href={homepageUrl}>
                <ArrowLeft className="w-5 h-5" />
                {buttonLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <FooterNav currentLocale={activeLocale} />
    </Fragment>
  )
}
