'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export interface FAQItem {
  id?: string | null
  question: string
  answer: DefaultTypedEditorState
}

export interface FAQBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  richText?: DefaultTypedEditorState | null
  items?: FAQItem[] | null
}

export const FAQBlock: React.FC<FAQBlockProps> = ({
  sectionId,
  badgeText,
  richText,
  items,
}) => {
  const faqList = Array.isArray(items) ? items : []

  return (
    <section id={sectionId || undefined} className="border-y border-neutral-200 bg-neutral-50 text-neutral-950">
      <div className="container">
        <div className="grid gap-16 py-24 lg:grid-cols-2 lg:py-36">
          <div>
            {badgeText && (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                {badgeText}
              </p>
            )}

            {richText && (
              <RichText
                data={richText}
                enableGutter={false}
                className="prose-h2:text-5xl prose-h2:font-semibold prose-h2:tracking-tighter md:prose-h2:text-6xl prose-p:text-lg prose-p:leading-8 prose-p:text-neutral-500"
              />
            )}
          </div>

          {faqList.length > 0 && (
            <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
              {faqList.map((faq, index) => (
                <AccordionItem key={faq.id || index} value={`item-${index}`}>
                  <AccordionTrigger className="py-7 text-left text-lg font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-7">
                    {faq.answer && (
                      <RichText
                        data={faq.answer}
                        enableGutter={false}
                        className="prose-p:text-base prose-p:leading-7 prose-p:text-neutral-500 prose-p:mt-0 prose-p:mb-0 [&_p+p]:mt-4"
                      />
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </section>
  )
}
