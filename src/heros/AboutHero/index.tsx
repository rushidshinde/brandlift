'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export interface AboutHeroProps {
  sectionId?: string | null
  badgeText?: string | null
  title?: string | null
  titleHighlight?: string | null
  description?: DefaultTypedEditorState | null
  links?: Array<{ link: Record<string, any>; id?: string | null }> | null
  rightSideType?: 'default' | 'image' | null
  rightSideSubtitle?: string | null
  rightSideTitle?: string | null
  media?: MediaType | number | null
}

export const AboutHero: React.FC<AboutHeroProps> = ({
  sectionId,
  badgeText,
  title,
  titleHighlight,
  description,
  links,
  rightSideType = 'default',
  rightSideSubtitle,
  rightSideTitle,
  media,
}) => {
  const isImageMode = rightSideType === 'image' && media && typeof media === 'object'

  return (
    <section id={sectionId || undefined} className="relative overflow-hidden border-b border-neutral-200 bg-white text-neutral-950">
      {/* Background Subtle Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,.04),transparent_40%)] pointer-events-none" />

      <div className="container">
        <div className="py-24 lg:py-36">
          <div className="relative z-10">
            {/* Badge / Overline */}
            {badgeText && (
              <Badge
                variant="outline"
                className="rounded-full px-5 py-2 text-sm font-medium uppercase tracking-[0.2em]"
              >
                {badgeText}
              </Badge>
            )}

            <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 items-stretch">
              {/* Left Content Area */}
              <div className="flex flex-col justify-center max-w-200">
                {(title || titleHighlight) && (
                  <h1 className="max-w-5xl text-[clamp(3.5rem,8vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] whitespace-pre-line">
                    {title && <span>{title} </span>}
                    {titleHighlight && (
                      <span className="text-neutral-400 inline mt-2 sm:mt-0">
                        {titleHighlight}
                      </span>
                    )}
                  </h1>
                )}

                {description && (
                  <div className="mt-10 max-w-2xl text-neutral-600">
                    <RichText
                      data={description}
                      enableGutter={false}
                      className="prose-p:text-lg prose-p:leading-8 lg:prose-p:text-xl lg:prose-p:leading-9 prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-6"
                    />
                  </div>
                )}

                {Array.isArray(links) && links.length > 0 && (
                  <div className="mt-12 flex flex-wrap gap-5">
                    {links.map(({ link }, index) => {
                      if (!link) return null
                      return (
                        <CMSLink
                          key={index}
                          {...link}
                          className="rounded-full px-8 inline-flex items-center text-base font-medium h-14"
                        />
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Right Side Visual Component */}
              <div>
                <div className="relative h-full min-h-100 lg:min-h-125 overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-950">
                  {isImageMode ? (
                    <>
                      <Media
                        resource={media}
                        fill
                        imgClassName="object-cover w-full h-full"
                        priority
                      />
                      {/* Dark Overlay for contrast when image is displayed */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-black/20" />
                    </>
                  ) : (
                    <>
                      {/* Default Concentric Circles Graphic */}
                      <div className="absolute left-1/2 top-1/2 h-112.5 w-112.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 lg:h-125 lg:w-125" />
                      <div className="absolute left-1/2 top-1/2 h-70 w-70 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 lg:h-80 lg:w-[320px]" />
                      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white lg:h-36 lg:w-36" />
                    </>
                  )}

                  {/* Right Side Text Overlay (Visible for both Default and Image modes) */}
                  {(rightSideSubtitle || rightSideTitle) && (
                    <div className="absolute bottom-8 left-8 right-8 z-10">
                      {rightSideSubtitle && (
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50 max-w-65">
                          {rightSideSubtitle}
                        </p>
                      )}
                      {rightSideTitle && (
                        <h3 className="mt-3 text-3xl font-semibold text-white whitespace-pre-line leading-tight max-w-65">
                          {rightSideTitle}
                        </h3>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

