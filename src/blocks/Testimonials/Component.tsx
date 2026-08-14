'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import RichText from '@/components/RichText'

export interface TestimonialItem {
  id?: string | null
  rating?: number | null
  quote: string
  name: string
  role?: string | null
}

export interface TestimonialsBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  richText?: DefaultTypedEditorState | null
  items?: TestimonialItem[] | null
}

export const TestimonialsBlock: React.FC<TestimonialsBlockProps> = ({
  sectionId,
  badgeText,
  richText,
  items,
}) => {
  const testimonialList = Array.isArray(items) ? items : []

  return (
    <section id={sectionId || undefined} className="bg-white text-neutral-950">
      <div className="container">
        <div className="py-24 lg:py-36">
          {(badgeText || richText) && (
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
          )}

          {testimonialList.length > 0 && (
            <Swiper
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              grabCursor={true}
              modules={[Autoplay, Pagination]}
              className="testimonialsSwiper pb-14! [&_.swiper-pagination]:text-right! [&_.swiper-pagination-bullet]:bg-neutral-300! [&_.swiper-pagination-bullet]:opacity-100! [&_.swiper-pagination-bullet]:transition-all! [&_.swiper-pagination-bullet]:duration-300! [&_.swiper-pagination-bullet-active]:w-8! [&_.swiper-pagination-bullet-active]:rounded-full! [&_.swiper-pagination-bullet-active]:bg-neutral-900!"
            >
              {testimonialList.map((item, index) => {
                const starCount = Math.min(Math.max(item.rating ?? 5, 1), 5)

                return (
                  <SwiperSlide key={item.id || index} className="h-auto! flex flex-col">
                    <div className="h-full rounded-3xl border border-neutral-200 p-8 lg:p-10 flex flex-col justify-between bg-white">
                      <div>
                        <div className="mb-12 flex gap-1 text-neutral-900">
                          {Array.from({ length: starCount }).map((_, starIdx) => (
                            <span key={starIdx}>★</span>
                          ))}
                        </div>

                        <blockquote className="text-xl leading-8 tracking-tight">
                          &quot;{item.quote}&quot;
                        </blockquote>
                      </div>

                      <div className="mt-10 border-t border-neutral-200 pt-6">
                        <p className="font-medium">{item.name}</p>
                        {item.role && (
                          <p className="mt-1 text-sm text-neutral-500">{item.role}</p>
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                )
              })}
            </Swiper>
          )}
        </div>
      </div>
    </section>
  )
}
