'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'

export interface StatItem {
  id?: string | null
  prefix?: string | null
  value?: number | null
  suffix?: string | null
  decimals?: number | null
  label: string
}

export interface StatsBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  richText?: DefaultTypedEditorState | null
  stats?: StatItem[] | null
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
          const duration = 2000 // 2 seconds animation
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
    <div ref={containerRef} className="text-5xl font-semibold tracking-tighter md:text-6xl">
      {prefix || ''}
      {formattedNumber}
      {suffix || ''}
    </div>
  )
}

export const StatsBlock: React.FC<StatsBlockProps> = ({
  sectionId,
  badgeText,
  richText,
  stats,
}) => {
  const statList = Array.isArray(stats) ? stats : []

  return (
    <section id={sectionId || undefined} className="bg-white text-neutral-950">
      <div className="container">
        <div className="py-24 lg:py-32">
          {(badgeText || richText) && (
            <div className="mb-20">
              {badgeText && (
                <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {badgeText}
                </p>
              )}

              {richText && (
                <div className="max-w-3xl">
                  <RichText
                    data={richText}
                    enableGutter={false}
                    className="prose-h2:text-5xl prose-h2:font-semibold prose-h2:tracking-tighter md:prose-h2:text-7xl prose-p:text-lg prose-p:leading-8 prose-p:text-neutral-500"
                  />
                </div>
              )}
            </div>
          )}

          {statList.length > 0 && (
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              {statList.map((item, index) => (
                <div key={item.id || index} className="border-t border-neutral-200 pt-6">
                  <StatCounter
                    prefix={item.prefix}
                    value={item.value}
                    suffix={item.suffix}
                    decimals={item.decimals}
                  />
                  <p className="mt-3 text-neutral-500">{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
