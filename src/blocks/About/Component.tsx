'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'

export interface AboutBlockProps {
  badgeText?: string | null
  heading?: string | null
  description?: DefaultTypedEditorState | null
  link?: Record<string, any> | null
}

export const AboutBlock: React.FC<AboutBlockProps> = ({
  badgeText,
  heading,
  description,
  link,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-white text-neutral-950">
      <div className="container">
        <div className="grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-32">
          {/* Left Column */}
          <div>
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {heading && (
              <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl lg:text-6xl">
                {heading}
              </h2>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-end">
            {description && (
              <div className="text-lg leading-8 text-neutral-600 lg:text-xl lg:leading-9 [&_p]:mb-6 last:[&_p]:mb-0">
                <RichText data={description} enableGutter={false} className='text-lg lg:text-xl leading-8 lg:leading-9'/>
              </div>
            )}

            {link && (link.url || link.reference || link.label) && (
              <div className="mt-8">
                <CMSLink
                  {...link}
                  className="inline-flex items-center gap-2 font-medium"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
