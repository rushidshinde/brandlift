'use client'

import {
  AlertCircle,
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronLeftCircle,
  ChevronRight,
  ChevronRightCircle,
  Clock,
  Download,
  Edit,
  ExternalLink,
  Eye,
  Globe,
  Heart,
  Info,
  Link as LinkIcon,
  Mail,
  MapPin,
  Minus,
  Phone,
  Play,
  Plus,
  Search,
  Settings,
  Share,
  Star,
  Trash,
  Upload,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Media, Page } from '@/payload-types'
import { formatLocalizedUrl, getLocaleFromPathname } from '@/utilities/locale'

const LUCIDE_ICON_MAP: Record<string, LucideIcon> = {
  AlertCircle,
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronLeftCircle,
  ChevronRight,
  ChevronRightCircle,
  Clock,
  Download,
  Edit,
  ExternalLink,
  Eye,
  Globe,
  Heart,
  Info,
  LinkIcon,
  Mail,
  MapPin,
  Minus,
  Phone,
  Play,
  Plus,
  Search,
  Settings,
  Share,
  Star,
  Trash,
  Upload,
  User,
  Users,
  X,
}

export type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages'
    value: Page | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
  iconType?: 'none' | 'lucide' | 'media' | null
  iconName?: string | null
  iconUpload?: Media | number | null
  iconPosition?: 'before' | 'after' | null
  locale?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
    iconType,
    iconName,
    iconUpload,
    iconPosition = 'after',
    locale: localeFromProps,
  } = props

  const pathname = usePathname()
  const activeLocale = localeFromProps || getLocaleFromPathname(pathname)

  const rawHref =
    type === 'reference' && typeof reference?.value === 'object' && reference.value
      ? reference.value.fullPath ||
        `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
          reference.value.slug
        }`
      : url

  if (!rawHref) return null

  const href = formatLocalizedUrl(rawHref, activeLocale)

  const size = appearance === 'link' ? null : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  const LucideIconComponent =
    iconType === 'lucide' && iconName ? (LUCIDE_ICON_MAP[iconName] ?? null) : null

  const mediaIconUrl =
    iconType === 'media' && iconUpload && typeof iconUpload === 'object'
      ? (iconUpload as Media).url
      : null

  const mediaIconAlt =
    iconType === 'media' && iconUpload && typeof iconUpload === 'object'
      ? ((iconUpload as Media).alt ?? '')
      : ''

  const iconNode = LucideIconComponent ? (
    <LucideIconComponent className="size-4 shrink-0" aria-hidden="true" />
  ) : mediaIconUrl ? (
    <img src={mediaIconUrl} alt={mediaIconAlt} className="size-4 shrink-0" />
  ) : null

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href} {...newTabProps}>
        {iconPosition === 'before' && iconNode}
        {label && label}
        {children && children}
        {iconPosition === 'after' && iconNode}
      </Link>
    </Button>
  )
}
