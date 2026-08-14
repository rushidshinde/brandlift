'use client'

import React from 'react'
import { CMSLink } from '@/components/Link'

export interface ServiceItem {
  id?: string | null
  number?: string | null
  title: string
  link?: Record<string, any> | null
  description?: string | null
  tags?: Array<{ id?: string | null; tag?: string | null }> | null
}

export interface ServicesBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  description?: string | null
  items?: ServiceItem[] | null
}

export const ServicesBlock: React.FC<ServicesBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  description,
  items,
}) => {
  const serviceList = Array.isArray(items) ? items : []

  return (
    <section id={sectionId || undefined} className="bg-neutral-950 text-white">
      <div className="container">
        <div className="py-24 lg:py-36">
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              {badgeText && (
                <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                  {badgeText}
                </p>
              )}

              {heading && (
                <h2 className="max-w-3xl text-5xl font-semibold tracking-tighter md:text-7xl">
                  {heading}
                </h2>
              )}
            </div>

            {description && (
              <p className="max-w-md text-lg leading-8 text-white/50">
                {description}
              </p>
            )}
          </div>

          {serviceList.length > 0 && (
            <div className="divide-y divide-white/15 border-y border-white/15">
              {serviceList.map((service, index) => {
                const itemNumber =
                  service.number || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)
                const hasLink = Boolean(
                  service.link && (service.link.url || service.link.reference || service.link.label),
                )

                const tagList = Array.isArray(service.tags)
                  ? service.tags.map((t) => t.tag).filter(Boolean)
                  : []

                return (
                  <div
                    key={service.id || index}
                    className="group grid gap-8 py-10 transition lg:grid-cols-[100px_1fr_1fr] lg:py-14"
                  >
                    <span className="text-sm text-white/40">{itemNumber}</span>

                    <h3 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
                      {hasLink ? (
                        <CMSLink
                          {...service.link}
                          label={service.title}
                          className="hover:no-underline hover:text-white/80 transition-colors text-white font-medium"
                        />
                      ) : (
                        service.title
                      )}
                    </h3>

                    <div>
                      {service.description && (
                        <p className="max-w-lg text-base leading-7 text-white/60">
                          {service.description}
                        </p>
                      )}

                      {tagList.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {tagList.map((tag, tagIdx) => (
                            <span
                              key={tagIdx}
                              className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
