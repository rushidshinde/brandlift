'use client'

import React from 'react'

export interface WhyBrandLiftItem {
  id?: string | null
  number?: string | null
  title: string
  description?: string | null
}

export interface WhyBrandLiftBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  items?: WhyBrandLiftItem[] | null
}

export const WhyBrandLiftBlock: React.FC<WhyBrandLiftBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  items,
}) => {
  const itemList = Array.isArray(items) ? items : []

  return (
    <section id={sectionId || undefined} className="bg-white text-neutral-950">
      <div className="container">
        <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
          {/* Left Sticky Column */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {heading && (
              <h2 className="text-5xl font-semibold leading-[0.95] tracking-tighter md:text-7xl">
                {heading}
                {mutedHeading && (
                  <>
                    <br />
                    <span className="text-neutral-400">{mutedHeading}</span>
                  </>
                )}
              </h2>
            )}
          </div>

          {/* Right Column List */}
          {itemList.length > 0 && (
            <div className="space-y-6">
              {itemList.map((item, index) => {
                const itemNumber =
                  item.number || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)

                return (
                  <div key={item.id || index} className="border-t border-neutral-200 py-8">
                    <div className="flex gap-6">
                      <span className="text-sm text-neutral-400">{itemNumber}</span>

                      <div>
                        <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
                        {item.description && (
                          <p className="mt-4 max-w-lg leading-7 text-neutral-500">
                            {item.description}
                          </p>
                        )}
                      </div>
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
