'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'

export interface TimelineItem {
  year?: string | null
  content?: DefaultTypedEditorState | null
  id?: string | null
}

export interface TimelineBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  items?: TimelineItem[] | null
}

export const TimelineBlock: React.FC<TimelineBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  items,
}) => {
  return (
    <section id={sectionId || undefined} className="border-y border-neutral-200 bg-neutral-50 py-24 lg:py-36">
      <div className="container">
        {(badgeText || heading || mutedHeading) && (
          <div className="mb-20">
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {(heading || mutedHeading) && (
              <h2 className="max-w-3xl text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
                {heading && <span>{heading} </span>}
                {mutedHeading && (
                  <span className="text-neutral-400 inline">{mutedHeading}</span>
                )}
              </h2>
            )}
          </div>
        )}

        {Array.isArray(items) && items.length > 0 && (
          <div className="space-y-10 lg:space-y-12">
            {items.map((item, index) => {
              if (!item) return null
              return (
                <div
                  key={item.id || index}
                  className="grid gap-6 border-l-2 border-neutral-300 pl-6 sm:pl-8 lg:grid-cols-[180px_1fr] lg:gap-8"
                >
                  <div>
                    {item.year && (
                      <span className="text-3xl font-semibold tracking-tight">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <div>
                    {item.content && (
                      <div className="w-full">
                        <RichText
                          data={item.content}
                          enableGutter={false}
                          className="max-w-2xl mx-0 prose-h3:text-2xl prose-h3:font-semibold prose-h3:tracking-tight prose-h3:mt-0 prose-h3:mb-3 prose-p:text-base prose-p:leading-7 lg:prose-p:text-lg lg:prose-p:leading-8 prose-p:text-neutral-600 prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-4"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </section>
  )
}
