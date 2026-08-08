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
    <section id="process" className="py-28 lg:py-40 text-neutral-950">
      <div className="container">
        {/* Section Header (Centered layout matching old-demo/about page.tsx) */}
        <div className="mb-24 text-center">
          {badgeText && (
            <p className="text-sm uppercase tracking-[0.25em] text-neutral-400">
              {badgeText}
            </p>
          )}

          {(heading || mutedHeading) && (
            <h2 className="mt-6 text-5xl font-semibold tracking-tighter lg:text-7xl">
              {heading && <span>{heading}</span>}
              {heading && mutedHeading && <br />}
              {mutedHeading && <span className="text-neutral-400">{mutedHeading}</span>}
            </h2>
          )}

          {description && (
            <div className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
              <RichText data={description} enableGutter={false} className='prose-p:text-lg prose-p:leading-8'/>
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
                <div className="relative h-full bg-white p-10">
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
                  <div className="mt-10 text-sm font-medium uppercase tracking-[0.25em] text-neutral-400">
                    {stepNumber}
                  </div>

                  {/* Step Title */}
                  <h3 className="mt-3 text-3xl font-semibold">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  {step.description && (
                    <p className="mt-5 leading-8 text-neutral-600">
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
