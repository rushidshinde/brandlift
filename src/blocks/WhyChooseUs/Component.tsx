'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { Check } from 'lucide-react'
import type { IconFieldData } from '@/fields/icon'

export interface WhyChooseUsItem extends IconFieldData {
  id?: string | null
  text: string
}

export interface WhyChooseUsBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  description?: DefaultTypedEditorState | null
  items?: WhyChooseUsItem[] | null
}

export const WhyChooseUsBlock: React.FC<WhyChooseUsBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  description,
  items,
}) => {
  const itemList = Array.isArray(items) ? items : []

  return (
    <section id={sectionId || undefined} className="overflow-hidden bg-neutral-950 py-24 text-white lg:py-36">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left Header Column */}
          <div>
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
                {badgeText}
              </p>
            )}

            {(heading || mutedHeading) && (
              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tighter md:text-6xl lg:text-7xl whitespace-pre-line">
                {heading && <span>{heading}</span>}
                {heading && mutedHeading && <br />}
                {mutedHeading && (
                  <span className="text-white/40 inline">{mutedHeading}</span>
                )}
              </h2>
            )}

            {description && (
              <div className="mt-8 max-w-md text-lg leading-8 text-white/60 md:mt-10 lg:leading-9">
                <RichText data={description} enableGutter={false} className="prose-p:text-lg prose-p:leading-8 lg:prose-p:leading-9 prose-p:text-white/60" />
              </div>
            )}
          </div>

          {/* Right Checklist Column */}
          <div className="flex flex-col justify-center">
            {itemList.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {itemList.map((item, index) => {
                  const hasCustomIcon = item.iconType && item.iconType !== 'none'

                  return (
                    <div key={item.id || index} className="flex items-center gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-neutral-950">
                        {hasCustomIcon ? (
                          <Icon
                            iconType={item.iconType}
                            iconName={item.iconName}
                            iconUpload={item.iconUpload}
                            className="h-4 w-4"
                          />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                      </div>

                      <span className="text-base text-white/80 md:text-lg">
                        {item.text}
                      </span>
                    </div>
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

export default WhyChooseUsBlock
