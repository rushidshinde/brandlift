import React from 'react'
import { isNonDefaultLocale, DEFAULT_LOCALE, type TypedLocale } from '@/utilities/locale'

interface PageProps {
  params: Promise<{
    segments?: string[]
  }>
}

export default async function Pages({ params }: PageProps) {
  const resolvedParams = await params
  const rawSegments = resolvedParams.segments || []

  let locale: TypedLocale = DEFAULT_LOCALE
  let slugSegments = rawSegments

  if (rawSegments.length > 0 && isNonDefaultLocale(rawSegments[0])) {
    locale = rawSegments[0] as TypedLocale
    slugSegments = rawSegments.slice(1)
  }

  const slug = slugSegments.join('/') || 'home'

  return (
    <main>
      <section className="container py-12">
        <h1 className="text-3xl font-bold text-white mb-4">Pages</h1>
        <p className="text-slate-400">
          Current Locale: <span className="text-emerald-400 font-semibold">{locale}</span>
        </p>
        <p className="text-slate-400">
          Page Route: <span className="text-sky-400 font-semibold">/{slug}</span>
        </p>
      </section>
    </main>
  )
}
