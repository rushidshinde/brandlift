'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'

export interface ProcessStep {
  id?: string | null
  number?: string | null
  title: string
  description?: string | null
}

export interface ProcessBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  richText?: DefaultTypedEditorState | null
  steps?: ProcessStep[] | null
}

export const ProcessBlock: React.FC<ProcessBlockProps> = ({
  sectionId,
  badgeText,
  richText,
  steps,
}) => {
  const stepList = Array.isArray(steps) ? steps : []

  return (
    <section id={sectionId || undefined} className="border-y border-neutral-200 bg-neutral-50 text-neutral-950">
      <div className="container">
        <div className="py-24 lg:py-36">
          <div className="mb-20">
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {richText && (
              <div className="max-w-3xl">
                <RichText
                  data={richText}
                  enableGutter={false}
                  className="prose-h2:text-5xl prose-h2:font-semibold prose-h2:tracking-tighter md:prose-h2:text-7xl prose-p:text-lg prose-p:leading-8 prose-p:text-neutral-500"
                />
              </div>
            )}
          </div>

          {stepList.length > 0 && (
            <div className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">
              {stepList.map((item, index) => {
                const itemNumber =
                  item.number || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)

                return (
                  <div key={item.id || index} className="bg-neutral-50 p-8 lg:p-10">
                    <span className="text-sm text-neutral-400">{itemNumber}</span>

                    <h3 className="mt-20 text-3xl font-medium tracking-tight">{item.title}</h3>

                    {item.description && (
                      <p className="mt-5 leading-7 text-neutral-500">{item.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
