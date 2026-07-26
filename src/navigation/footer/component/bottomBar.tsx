import Link from 'next/link'
import { CMSLink } from '@/components/Link'
import { getCurrentYear } from '@/lib/getCurrentYear'
import { Footer } from '@/payload-types'

interface BottomBarProps {
  copyrightStart?: string | null
  developedByLabel?: string | null
  developedByUrl?: string | null
  legalLinks?: Footer['legalLinks']
  currentLocale?: string
}

export default async function BottomBar({
  copyrightStart,
  developedByLabel,
  developedByUrl,
  legalLinks,
  currentLocale,
}: BottomBarProps) {
  const year = await getCurrentYear()

  return (
    <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row items-center">
      <p className="text-sm text-white/40 text-center sm:text-left">
        {copyrightStart
          ? copyrightStart.replace('{year}', year.toString())
          : `© ${year} BrandLift. All rights reserved.`}
        {developedByLabel && developedByUrl && (
          <span className="ml-1">
            Developed by{' '}
            <Link
              href={developedByUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline underline-offset-2"
            >
              {developedByLabel}
            </Link>
          </span>
        )}
      </p>
      {legalLinks && legalLinks.length > 0 && (
        <div className="flex flex-wrap gap-6">
          {legalLinks.map((item, idx) => (
            <CMSLink
              key={idx}
              {...item.link}
              locale={currentLocale}
              className="text-sm text-white/40 hover:text-white transition-colors"
            />
          ))}
        </div>
      )}
    </div>
  )
}
