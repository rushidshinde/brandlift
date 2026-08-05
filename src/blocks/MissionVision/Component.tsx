'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import {
  Compass,
  Gem,
  Globe,
  HeartHandshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users2,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import RichText from '@/components/RichText'

const ICON_MAP: Record<string, LucideIcon> = {
  HeartHandshake,
  Rocket,
  Target,
  Compass,
  Sparkles,
  ShieldCheck,
  Globe,
  Lightbulb,
  Gem,
  Users2,
  TrendingUp,
}

export interface MissionVisionCard {
  theme?: 'dark' | 'light' | null
  iconName?: string | null
  title?: string | null
  description?: DefaultTypedEditorState | null
  id?: string | null
}

export interface MissionVisionBlockProps {
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  cards?: MissionVisionCard[] | null
}

export const MissionVisionBlock: React.FC<MissionVisionBlockProps> = ({
  badgeText,
  heading,
  mutedHeading,
  cards,
}) => {
  return (
    <section className="py-28 lg:py-40">
      <div className="container">
        {(badgeText || heading || mutedHeading) && (
          <div className="mb-16">
            {badgeText && (
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-neutral-400">
                {badgeText}
              </p>
            )}

            {(heading || mutedHeading) && (
              <h2 className="mt-5 text-5xl font-semibold tracking-tighter lg:text-7xl">
                {heading && <span>{heading} </span>}
                {mutedHeading && (
                  <span className="text-neutral-400 block sm:inline">{mutedHeading}</span>
                )}
              </h2>
            )}
          </div>
        )}

        {Array.isArray(cards) && cards.length > 0 && (
          <div className="grid gap-8 lg:grid-cols-2">
            {cards.map((card, index) => {
              if (!card) return null
              const Icon = card.iconName && ICON_MAP[card.iconName] ? ICON_MAP[card.iconName] : null
              const isDark = card.theme === 'dark'

              return (
                <div key={card.id || index} className={cn(isDark && 'dark')}>
                  <Card
                    className={cn(
                      'rounded-[2rem] border border-border bg-card text-card-foreground',
                      isDark && 'border-0 bg-neutral-950 text-white'
                    )}
                  >
                    <CardContent className="p-12">
                      {Icon && <Icon className="h-10 w-10 text-foreground" />}

                      {card.title && (
                        <h3 className="mt-12 text-5xl font-semibold tracking-tight text-foreground">
                          {card.title}
                        </h3>
                      )}

                      {card.description && (
                        <div className="mt-8">
                          <RichText
                            data={card.description}
                            enableGutter={false}
                            className="prose-p:text-lg prose-p:leading-9 prose-p:text-muted-foreground prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-4"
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
