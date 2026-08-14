'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'
import type { IconFieldData } from '@/fields/icon'

export interface MissionVisionCard extends IconFieldData {
  theme?: 'dark' | 'light' | null
  title?: string | null
  description?: DefaultTypedEditorState | null
  id?: string | null
}


export interface MissionVisionBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  cards?: MissionVisionCard[] | null
}

export const MissionVisionBlock: React.FC<MissionVisionBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  cards,
}) => {
  return (
    <section id={sectionId || undefined} className="py-24 lg:py-36">
      <div className="container">
        {(badgeText || heading || mutedHeading) && (
          <div className="mb-16">
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
                {badgeText}
              </p>
            )}

            {(heading || mutedHeading) && (
              <h2 className="mt-5 text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
                {heading && <span>{heading} </span>}
                {mutedHeading && (
                  <span className="text-neutral-400 inline">{mutedHeading}</span>
                )}
              </h2>
            )}
          </div>
        )}

        {Array.isArray(cards) && cards.length > 0 && (
          <div className="grid gap-8 lg:grid-cols-2">
            {cards.map((card, index) => {
              if (!card) return null
              const isDark = card.theme === 'dark'

              return (
                <div key={card.id || index} className={cn(isDark && 'dark')}>
                  <Card
                    className={cn(
                      'rounded-[2rem] border border-border bg-card text-card-foreground',
                      isDark && 'border-0 bg-neutral-950 text-white'
                    )}
                  >
                    <CardContent className="p-8 lg:p-12">
                      <Icon icon={card} className="h-10 w-10 text-foreground" size={40} />

                      {card.title && (
                        <h3 className="mt-8 text-3xl font-semibold tracking-tight text-foreground md:text-5xl lg:mt-12">
                          {card.title}
                        </h3>
                      )}

                      {card.description && (
                        <div className="mt-6 lg:mt-8">
                          <RichText
                            data={card.description}
                            enableGutter={false}
                            className="prose-p:text-base prose-p:leading-7 lg:prose-p:text-lg lg:prose-p:leading-9 prose-p:text-muted-foreground prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-4"
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </section>
  )
}
