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
    <div className="w-full">
      <div className="container">
        <div className="py-4 flex flex-wrap items-center lg:justify-between justify-center gap-2 border-t border-white/10">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            {copyrightStart
              ? copyrightStart.replace('{year}', year.toString())
              : `© ${year} GCC Insights · All rights reserved · Powered by `}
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
            <p className="text-xs text-primary/60 italic text-center sm:text-right">{tagline}</p>
          )}
        </div>
      </div>
    </div>
  )
}
