'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'

export interface AboutBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  description?: DefaultTypedEditorState | null
  links?: Array<{ link: Record<string, any>; id?: string | null }> | null
}

export const AboutBlock: React.FC<AboutBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  description,
  links,
}) => {
  return (
    <section id={sectionId || undefined} className="relative overflow-hidden border-b border-neutral-200 bg-white text-neutral-950">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 py-24 lg:py-36">
          {/* Left Column */}
          <div>
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {(heading || mutedHeading) && (
              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl lg:text-7xl">
                {heading && <span>{heading} </span>}
                {mutedHeading && (
                  <span className="text-neutral-400 inline">{mutedHeading}</span>
                )}
              </h2>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-end">
            {description && (
              <RichText
                data={description}
                enableGutter={false}
                className="prose-p:text-lg prose-p:leading-8 lg:prose-p:text-xl lg:prose-p:leading-9 prose-p:text-neutral-600 prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-6"
              />
            )}


            {Array.isArray(links) && links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-4">
                {links.map(({ link }, index) => {
                  if (!link) return null
                  return (
                    <CMSLink
                      key={index}
                      {...link}
                      className="inline-flex items-center gap-2 text-lg font-medium text-neutral-900 hover:no-underline"
                    />
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
