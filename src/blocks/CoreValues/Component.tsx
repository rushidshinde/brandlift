'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { CMSLink, type CMSLinkType } from '@/components/Link'
import type { IconFieldData } from '@/fields/icon'

export interface CoreValuesItem extends IconFieldData {
  title?: string | null
  description?: string | null
  link?: CMSLinkType | null
  id?: string | null
}

export interface CoreValuesBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  description?: DefaultTypedEditorState | null
  items?: CoreValuesItem[] | null
}

export const CoreValuesBlock: React.FC<CoreValuesBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  description,
  items,
}) => {
  return (
    <section id={sectionId || undefined} className="border-y border-neutral-200 bg-neutral-50 py-24 lg:py-36">
      <div className="container">
        {(badgeText || heading || mutedHeading || description) && (
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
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

            {description && (
              <div className="max-w-md">
                <RichText
                  data={description}
                  enableGutter={false}
                  className="prose-p:text-lg prose-p:leading-8 prose-p:text-neutral-600 prose-p:m-0 [&_p+p]:mt-4"
                />
              </div>
            )}
          </div>
        )}

        {Array.isArray(items) && items.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item, index) => {
              if (!item) return null

              const hasLink = Boolean(
                item.link && (item.link.url || (item.link.type === 'reference' && item.link.reference))
              )

              const cardContent = (
                <Card className="group h-full rounded-[2rem] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-neutral-900">
                  <CardContent className="p-8 lg:p-10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-950 text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon icon={item} size={24} className="h-6 w-6" />
                    </div>

                    {item.title && (
                      <h3 className="mt-8 text-2xl font-semibold tracking-tight text-neutral-950 md:text-3xl md:mt-10">
                        {item.title}
                      </h3>
                    )}

                    {item.description && (
                      <p className="mt-4 leading-7 text-neutral-600 md:mt-5 lg:leading-8">{item.description}</p>
                    )}
                  </CardContent>
                </Card>
              )


              if (hasLink && item.link) {
                return (
                  <CMSLink
                    key={item.id || index}
                    {...item.link}
                    appearance="inline"
                    className="block h-full no-underline"
                  >
                    {cardContent}
                  </CMSLink>
                )
              }

              return <div key={item.id || index}>{cardContent}</div>
            })}
          </div>
        )}
      </div>
    </section>
  )
}
