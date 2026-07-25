'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Page } from '@/payload-types'
import { formatLocalizedUrl, getLocaleFromPathname, parseLocalePath } from '@/utilities/locale'

type NavLinkProps = {
  link: {
    type?: ('reference' | 'custom') | null
    newTab?: boolean | null
    reference?: {
      relationTo: 'pages'
      value: number | Page
    } | null
    url?: string | null
    label: string
  }
  className?: string
  activeClassName?: string
  /** When true, applies active styling based on current route. Used only in header nav. */
  showActiveState?: boolean
  locale?: string | null
}

export function NavLink({
  link,
  className,
  activeClassName,
  showActiveState = false,
  locale: localeFromProps,
}: NavLinkProps) {
  const pathname = usePathname()
  const activeLocale = localeFromProps || getLocaleFromPathname(pathname)
  const { type, newTab, reference, url, label } = link

  let rawHref = '#'
  if (type === 'custom' && url) {
    rawHref = url
  } else if (type === 'reference' && reference?.value) {
    const doc = reference.value as Page
    rawHref = doc.fullPath || '#'
  }

  const safeHref = formatLocalizedUrl(rawHref, activeLocale)
  const newTabProps = newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  const currentCleanPath = parseLocalePath(pathname).cleanPath
  const targetCleanPath = parseLocalePath(safeHref).cleanPath

  const isActive =
    showActiveState &&
    (targetCleanPath === currentCleanPath ||
      (targetCleanPath !== '/' && currentCleanPath.startsWith(targetCleanPath)))

  return (
    <Link href={safeHref} className={cn(className, isActive && activeClassName)} {...newTabProps}>
      {label}
    </Link>
  )
}
