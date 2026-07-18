'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Page } from '@/payload-types'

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
}

export function NavLink({ link, className, activeClassName, showActiveState = false }: NavLinkProps) {
  const pathname = usePathname()
  const { type, newTab, reference, url, label } = link

  let href = '#'
  if (type === 'custom' && url) {
    href = url
  } else if (type === 'reference' && reference?.value) {
    const doc = reference.value as Page
    href = doc.fullPath || '#'
  }

  const safeHref = href && href.trim() !== '' ? href : '#'

  const newTabProps = newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

  // Determine if this link is the active page
  const isActive = showActiveState && (
    safeHref === pathname ||
    (safeHref === '/' && pathname === '/') ||
    (safeHref !== '/' && pathname.startsWith(safeHref))
  )

  return (
    <Link
      href={safeHref}
      className={cn(
        className,
        isActive && activeClassName,
      )}
      {...newTabProps}
    >
      {label}
    </Link>
  )
}
