import React from 'react'
import { icons, type LucideProps } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { fontAwesomeIconsMap } from '@/fields/fontawesome'
import { cn } from '@/lib/utils'
import type { Media as MediaType } from '@/payload-types'
import type { IconFieldData, IconTypeOption } from '@/fields/icon'

export type IconProps = Omit<LucideProps, 'ref'> & {
  /** Direct icon field object from Payload */
  icon?: IconFieldData | null
  /** Direct icon source type: 'none' | 'lucide' | 'fontawesome' | 'media' */
  iconType?: IconTypeOption | null
  /** Lucide or Font Awesome icon name */
  iconName?: string | null
  /** Media upload object or ID */
  iconUpload?: MediaType | number | string | null
  /** Custom CSS classes */
  className?: string
  /** Size of icon in pixels or CSS units (e.g. 24, "1.5rem") */
  size?: number | string
  /** Alt attribute override for media images */
  alt?: string
}

/**
 * Compatible frontend component for rendering icons configured via Payload CMS `icon()` field.
 * Supports Lucide SVG icons, Font Awesome icons, and uploaded Media assets.
 */
export const Icon: React.FC<IconProps> = ({
  icon,
  iconType: propIconType,
  iconName: propIconName,
  iconUpload: propIconUpload,
  className,
  size,
  strokeWidth = 2,
  alt,
  ...rest
}) => {
  const iconType = propIconType ?? icon?.iconType ?? 'none'
  const iconName = propIconName ?? icon?.iconName ?? (icon as any)?.faIconName
  const iconUpload = propIconUpload ?? icon?.iconUpload

  if (iconType === 'none' || !iconType) {
    return null
  }

  if (iconType === 'lucide' && iconName) {
    const LucideIconComponent = icons[iconName as keyof typeof icons]
    if (!LucideIconComponent) {
      return null
    }

    return (
      <LucideIconComponent
        className={cn('shrink-0', className)}
        size={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        {...rest}
      />
    )
  }

  if (iconType === 'fontawesome' && iconName) {
    const faIcon = fontAwesomeIconsMap[iconName]
    if (!faIcon) {
      return null
    }

    return (
      <FontAwesomeIcon
        icon={faIcon}
        className={cn('shrink-0', className)}
        style={{
          fontSize: size ? size : undefined,
        }}
        aria-hidden="true"
      />
    )
  }


  if (iconType === 'media' && iconUpload) {
    const mediaObj = typeof iconUpload === 'object' ? (iconUpload as MediaType) : null
    const mediaUrl = mediaObj?.url
    const mediaAlt = alt || mediaObj?.alt || 'Icon'

    if (!mediaUrl) return null

    return (
      <img
        src={mediaUrl}
        alt={mediaAlt}
        className={cn('shrink-0 object-contain', className)}
        style={{
          width: size ? size : undefined,
          height: size ? size : undefined,
        }}
        {...(rest as React.ImgHTMLAttributes<HTMLImageElement>)}
      />
    )
  }

  return null
}


export default Icon
