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
        <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
          {/* Left Column */}
          <div>
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {heading && (
              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
                {heading}
              </h2>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-end">
            {description && (
              <RichText
                data={description}
                enableGutter={false}
                className="prose-p:text-xl prose-p:leading-9 prose-p:text-neutral-600 prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-6"
              />
            )}

            {link && (link.url || link.reference || link.label) && (
              <div className="mt-8">
                <CMSLink
                  {...link}
                  className="inline-flex items-center gap-2 text-lg font-medium text-neutral-900 hover:no-underline"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
