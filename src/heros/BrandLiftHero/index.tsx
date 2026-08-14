'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'
import { Sparkles } from 'lucide-react'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { ImageMedia } from '@/components/Media/ImageMedia'
import RichText from '@/components/RichText'

export interface BrandLiftHeroProps {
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
  media?: MediaType | number | null
}

export const BrandLiftHero: React.FC<BrandLiftHeroProps> = ({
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
  media,
}) => {
  return (
    <section id={sectionId || undefined} className="relative overflow-hidden border-b border-neutral-200 bg-white text-neutral-950">
      <div className="container">
        <div className="py-20 lg:py-32">
          <div className="max-w-5xl">
            {/* Badge */}
            {(badgeText || showBadgeIcon) && (
              <div className="mb-8 flex items-center gap-3">
                {showBadgeIcon && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-white shrink-0">
                    {badgeIconType === 'svg' && badgeIconSvg ? (
                      <div
                        className="h-4 w-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4 [&>svg]:fill-current"
                        dangerouslySetInnerHTML={{ __html: badgeIconSvg }}
                      />
                    ) : badgeIconType === 'media' && badgeIconMedia && typeof badgeIconMedia === 'object' ? (
                      <ImageMedia
                        resource={badgeIconMedia}
                        alt="Badge Icon"
                        imgClassName="h-4 w-4 object-contain"
                      />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>
                )}
                {badgeText && (
                  <span className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                    {badgeText}
                  </span>
                )}
              </div>
            )}

            {/* Two-tone Headline */}
            {(title || titleHighlight) && (
              <h1 className="max-w-6xl text-[clamp(3rem,7.5vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
                {title && <span>{title} </span>}
                {titleHighlight && (
                  <span className="text-neutral-400 block sm:inline">{titleHighlight}</span>
                )}
              </h1>
            )}

            {/* Paragraph & CTA Button */}
            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              {description && (
                <div className="max-w-xl text-lg leading-8 text-neutral-600 lg:text-xl">
                  <RichText data={description} enableGutter={false} />
                </div>
              )}

              {ctaLink && (ctaLink.url || ctaLink.reference || ctaLink.label) && (
                <CMSLink
                  {...ctaLink}
                  className="h-14 rounded-full px-8 inline-flex items-center text-base font-medium"
                />
              )}
            </div>
          </div>
        </div>

        {/* Visual Media Card */}
        <div className="pb-8">
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-neutral-950 lg:min-h-130">
            {media && typeof media === 'object' ? (
              <Media
                resource={media}
                fill
                imgClassName="object-cover w-full h-full"
                priority
              />
            ) : (
              /* Fallback geometric graphic matching demo page */
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-105 w-105 rounded-full border border-white/20 lg:h-162 lg:w-162" />
                <div className="absolute h-70 w-70 rounded-full border border-white/20 lg:h-112 lg:w-md" />
                <div className="absolute h-35 w-35 rounded-full bg-white lg:h-55 lg:w-55" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
