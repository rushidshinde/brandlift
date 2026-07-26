import Link from 'next/link'
import { getCurrentYear } from '@/lib/getCurrentYear'

interface BottomBarProps {
  copyrightStart?: string | null
  bottomPoweredByLabel?: string | null
  bottomPoweredByUrl?: string | null
  tagline?: string | null
}

export default async function BottomBar({
  copyrightStart,
  bottomPoweredByLabel,
  bottomPoweredByUrl,
  tagline,
}: BottomBarProps) {
  const year = await getCurrentYear()

  return (
    <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row items-center">
      <p className="text-sm text-white/40 text-center sm:text-left">
        {copyrightStart
          ? copyrightStart.replace('{year}', year.toString())
          : `© ${year} BrandLift. All rights reserved.`}
        {bottomPoweredByLabel && bottomPoweredByUrl && (
          <span className="ml-1">
            Powered by{' '}
            <Link
              href={bottomPoweredByUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline underline-offset-2"
            >
              {bottomPoweredByLabel}
            </Link>
          </span>
        )}
      </p>
      {tagline && (
        <p className="text-sm text-white/40 italic text-center sm:text-right">{tagline}</p>
      )}
    </div>
  )
}
