'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import { CMSLink, type CMSLinkType } from '@/components/Link'

export interface FinalCTA2StatItem {
  id?: string | null
  prefix?: string | null
  value?: number | null
  suffix?: string | null
  decimals?: number | null
  label: string
}

export interface FinalCTA2BlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  description?: DefaultTypedEditorState | null
  links?: Array<{ link: CMSLinkType; id?: string | null }> | null
  desktopColumns?: '3' | '4' | null
  stats?: FinalCTA2StatItem[] | null
}

function StatCounter({
  prefix,
  value,
  suffix,
  decimals,
}: {
  prefix?: string | null
  value?: number | null
  suffix?: string | null
  decimals?: number | null
}) {
  const targetValue = value ?? 0
  const dec = decimals ?? 0
  const [currentCount, setCurrentCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const startTime = performance.now()

          const animate = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)

            setCurrentCount(easeProgress * targetValue)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCurrentCount(targetValue)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [targetValue])

  const formattedNumber = currentCount.toFixed(dec)

  return (
    <div ref={containerRef} className="text-4xl font-semibold md:text-5xl">
      {prefix || ''}
      {formattedNumber}
      {suffix || ''}
    </div>
  )
}

export const FinalCTA2Block: React.FC<FinalCTA2BlockProps> = ({
  sectionId,
  badgeText,
  heading,
  description,
  links,
  desktopColumns = '3',
  stats,
}) => {
  const statList = Array.isArray(stats) ? stats : []
  const linkList = Array.isArray(links) ? links : []
  const is4Columns = desktopColumns === '4'

  const gridLayoutClass = is4Columns
    ? 'mt-20 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2 lg:grid-cols-4 lg:mt-28'
    : 'mt-20 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3 lg:mt-28'

  return (
    <section id={sectionId || undefined} className="dark relative overflow-hidden bg-neutral-950 py-28 text-white lg:py-44">
      {/* Background Concentric Circles Graphic */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 lg:h-162.5 lg:w-162.5" />
        <div className="absolute left-1/2 top-1/2 h-87.5 w-87.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 lg:h-112.5 lg:w-112.5" />
        <div className="absolute left-1/2 top-1/2 h-50 w-50 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 lg:h-70 lg:w-70" />
      </div>

      <div className="container">
        <div className="relative max-w-5xl">
          {/* Badge / Overline */}
          {badgeText && (
            <p className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
              {badgeText}
            </p>
          )}

          {/* Heading */}
          {heading && (
            <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[0.88] tracking-[-0.075em] whitespace-pre-line">
              {heading}
            </h2>
          )}

          {/* Description */}
          {description && (
            <div className="mt-10 max-w-2xl text-lg leading-8 text-white/60 lg:text-xl lg:leading-9">
              <RichText
                data={description}
                enableGutter={false}
                className="prose-p:text-lg prose-p:leading-8 lg:prose-p:text-xl lg:prose-p:leading-9 prose-p:text-white/60"
              />
            </div>
          )}

          {/* Action Buttons */}
          {linkList.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-5">
              {linkList.map(({ link: linkItem }, index) => {
                if (!linkItem) return null
                return (
                  <CMSLink
                    key={index}
                    {...linkItem}
                    className="h-14 rounded-full px-8 text-base font-medium inline-flex items-center"
                  />
                )
              })}
            </div>
          )}
        </div>

        {/* Bottom Key Metrics Row */}
        {statList.length > 0 && (
          <div className={gridLayoutClass}>
            {statList.map((stat, index) => (
              <div key={stat.id || index}>
                <StatCounter
                  prefix={stat.prefix}
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
                {stat.label && (
                  <p className="mt-2 text-sm text-white/50 md:text-base">
                    {stat.label}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FinalCTA2Block
