'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import { Icon } from '@/components/Icon'
import { CMSLink } from '@/components/Link'
import type { IconFieldData } from '@/fields/icon'

export interface Process2Step extends IconFieldData {
  id?: string | null
  number?: string | null
  title: string
  description?: string | null
  link?: any
}

export interface Process2BlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  description?: DefaultTypedEditorState | null
  columns?: '2' | '3' | '4' | '5' | null
  steps?: Process2Step[] | null
}

const gridColumnMap: Record<string, string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
  '5': 'lg:grid-cols-5',
}

export const Process2Block: React.FC<Process2BlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  description,
  columns = '5',
  steps,
}) => {
  const stepList = Array.isArray(steps) ? steps : []
  const desktopGridClass = gridColumnMap[columns || '5'] || 'lg:grid-cols-5'

  return (
    <section id={sectionId || undefined} className="py-24 lg:py-36 text-neutral-950">
      <div className="container">
        {/* Section Header (Centered layout matching old-demo/about page.tsx) */}
        <div className="mb-20 text-center">
          {badgeText && (
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              {badgeText}
            </p>
          )}

          {(heading || mutedHeading) && (
            <h2 className="max-w-3xl mx-auto text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl">
              {heading && <span>{heading}</span>}
              {mutedHeading && (
                <span className="text-neutral-400 inline">{mutedHeading}</span>
              )}
            </h2>
          )}

          {description && (
            <div className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
              <RichText data={description} enableGutter={false} className="prose-p:text-lg prose-p:leading-8"/>
            </div>
          )}
        </div>

        {/* Steps Grid (grid-cols-1 below lg, user choice on/above lg) */}
        {stepList.length > 0 && (
          <div
            className={`grid grid-cols-1 gap-px overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-200 ${desktopGridClass}`}
          >
            {stepList.map((step, index) => {
              const stepNumber =
                step.number || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)

              const cardContent = (
                <div className="relative h-full bg-white p-8 lg:p-10">
                  {index !== stepList.length - 1 && (
                    <div className="absolute right-0 top-12 hidden h-px w-10 bg-neutral-300 lg:block" />
                  )}

                  {/* Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                    <Icon
                      iconType={step.iconType}
                      iconName={step.iconName}
                      iconUpload={step.iconUpload}
                      className="h-6 w-6 text-white"
                    />
                  </div>

                  {/* Step Number */}
                  <div className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400 md:mt-10 md:tracking-[0.25em]">
                    {stepNumber}
                  </div>

                  {/* Step Title */}
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  {step.description && (
                    <p className="mt-4 leading-7 text-neutral-600 md:mt-5 lg:leading-8">
                      {step.description}
                    </p>
                  )}
                </div>
              )



              if (step.link && step.link.url) {
                return (
                  <CMSLink
                    key={step.id || index}
                    {...step.link}
                    className="block h-full no-underline"
                  >
                    {cardContent}
                  </CMSLink>
                )
              }

              return <div key={step.id || index}>{cardContent}</div>
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Process2Block
