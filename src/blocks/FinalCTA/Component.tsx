'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'

export interface FinalCTALink {
  link: Record<string, any>
  id?: string | null
}

export interface FinalCTABlockProps {
  sectionId?: string | null
  badgeText?: string | null
  richText?: DefaultTypedEditorState | null
  links?: FinalCTALink[] | null
}

export const FinalCTABlock: React.FC<FinalCTABlockProps> = ({
  sectionId,
  badgeText,
  richText,
  links,
}) => {
  const linkList = Array.isArray(links) ? links : []

  return (
    <section id={sectionId || undefined} className="bg-neutral-950 text-white">
      <div className="container">
        <div className="py-28 lg:py-44">
          <div className="max-w-5xl">
            {badgeText && (
              <p className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                {badgeText}
              </p>
            )}

            {richText && (
              <RichText
                data={richText}
                enableGutter={false}
                className="prose-h2:text-[clamp(3.5rem,8vw,8rem)] prose-h2:font-semibold prose-h2:leading-[0.88] prose-h2:tracking-[-0.075em] prose-h2:text-white prose-p:text-xl prose-p:leading-8 prose-p:text-white/70"
              />
            )}

            {linkList.length > 0 && (
              <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center">
                {linkList.map(({ link }, i) => (
                  <CMSLink key={i} {...link} className="dark h-14 rounded-full px-8 inline-flex items-center text-base font-medium"/>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
