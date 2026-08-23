'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'
import { Sparkles } from 'lucide-react'
import { CMSLink } from '@/components/Link'
import { ImageMedia } from '@/components/Media/ImageMedia'
import RichText from '@/components/RichText'

export interface ServicesHeroProps {
  sectionId?: string | null
  badgeText?: string | null
  showBadgeIcon?: boolean | null
  badgeIconType?: 'default' | 'media' | 'svg' | null
  badgeIconMedia?: MediaType | number | null
  badgeIconSvg?: string | null
  title?: string | null
  titleHighlight?: string | null
  description?: DefaultTypedEditorState | null
  ctaLink?: Record<string, any> | null
}

export const ServicesHero: React.FC<ServicesHeroProps> = ({
  sectionId,
  badgeText,
  showBadgeIcon = true,
  badgeIconType = 'default',
  badgeIconMedia,
  badgeIconSvg,
  title,
  titleHighlight,
  description,
  ctaLink,
}) => {
  const hasCta = Boolean(ctaLink && (ctaLink.url || ctaLink.reference || ctaLink.label))

  return (
    <section
      id={sectionId || undefined}
      className="relative border-b border-border bg-background text-foreground overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_10%,hsl(var(--primary)/0.16),transparent_32%)] pointer-events-none" />

      <div className="container mx-auto px-4 pb-20 pt-24 sm:px-6 md:pb-28 md:pt-32 lg:px-8">
        <div className="max-w-6xl">
          {/* Badge */}
          {(badgeText || showBadgeIcon) && (
            <div className="mb-6 flex items-center gap-3">
              {showBadgeIcon && (
                <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background shrink-0">
                  {badgeIconType === 'svg' && badgeIconSvg ? (
                    <div
                      className="size-5 flex items-center justify-center [&>svg]:size-5 [&>svg]:fill-current"
                      dangerouslySetInnerHTML={{ __html: badgeIconSvg }}
                    />
                  ) : badgeIconType === 'media' && badgeIconMedia && typeof badgeIconMedia === 'object' ? (
                    <ImageMedia
                      resource={badgeIconMedia}
                      alt="Badge Icon"
                      imgClassName="size-5 object-contain"
                    />
                  ) : (
                    <Sparkles className="size-5" />
                  )}
                </span>
              )}
              {badgeText && (
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {badgeText}
                </span>
              )}
            </div>
          )}

          {/* Two-tone Headline */}
          {(title || titleHighlight) && (
            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              {title && <span>{title} </span>}
              {titleHighlight && <span className="text-primary">{titleHighlight}</span>}
            </h1>
          )}

          {/* Description & CTA */}
          {(description || hasCta) && (
            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_0.6fr]">
              {description && (
                <div className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                  <RichText data={description} enableGutter={false} />
                </div>
              )}

              {hasCta && (
                <div className="flex items-start md:justify-end">
                  <CMSLink
                    {...ctaLink}
                    className="rounded-full px-8 inline-flex items-center text-base font-medium h-14"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
