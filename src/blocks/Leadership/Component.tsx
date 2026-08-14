'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import { CMSLink, type CMSLinkType } from '@/components/Link'
import { Card } from '@/components/ui/card'

export interface LeadershipMemberLink {
  id?: string | null
  link?: CMSLinkType | null
}

export interface LeadershipMember {
  id?: string | null
  name: string
  role?: string | null
  image: MediaType | number
  links?: LeadershipMemberLink[] | null
}

export interface LeadershipBlockProps {
  sectionId?: string | null
  badgeText?: string | null
  heading?: string | null
  mutedHeading?: string | null
  description?: DefaultTypedEditorState | null
  members?: LeadershipMember[] | null
}

export const LeadershipBlock: React.FC<LeadershipBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  mutedHeading,
  description,
  members,
}) => {
  const memberList = Array.isArray(members) ? members : []

  return (
    <section id={sectionId || undefined} className="py-24 text-neutral-950 lg:py-36">
      <div className="container">
        {/* Header Section */}
        {(badgeText || heading || mutedHeading || description) && (
          <div className="mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              {badgeText && (
                <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {badgeText}
                </p>
              )}

              {(heading || mutedHeading) && (
                <h2 className="text-4xl font-semibold tracking-tighter md:text-6xl lg:text-7xl whitespace-pre-line">
                  {heading && <span>{heading} </span>}
                  {heading && mutedHeading && <br />}
                  {mutedHeading && (
                    <span className="text-neutral-400 inline">{mutedHeading}</span>
                  )}
                </h2>
              )}
            </div>

            {description && (
              <div className="max-w-md text-lg leading-8 text-neutral-600">
                <RichText
                  data={description}
                  enableGutter={false}
                  className="prose-p:text-lg prose-p:leading-8 prose-p:text-neutral-600"
                />
              </div>
            )}
          </div>
        )}

        {/* Swiper Slider */}
        {memberList.length > 0 && (
          <Swiper
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              450: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1550: { slidesPerView: 4, spaceBetween: 24 },
            }}
            pagination={{ clickable: true }}
            grabCursor={true}
            modules={[Pagination]}
            className="leadershipSwiper pb-14! [&_.swiper-pagination]:text-right! [&_.swiper-pagination-bullet]:bg-neutral-300! [&_.swiper-pagination-bullet]:opacity-100! [&_.swiper-pagination-bullet]:transition-all! [&_.swiper-pagination-bullet]:duration-300! [&_.swiper-pagination-bullet-active]:w-8! [&_.swiper-pagination-bullet-active]:rounded-full! [&_.swiper-pagination-bullet-active]:bg-neutral-900!"
          >
            {memberList.map((member, index) => {
              if (!member) return null

              const memberLinks = Array.isArray(member.links) ? member.links : []

              return (
                <SwiperSlide key={member.id || index} className="h-auto! flex flex-col">
                  <Card className="group relative aspect-4/5 w-full overflow-hidden rounded-[2rem] border-0 bg-neutral-900">
                    {/* Member Photo */}
                    {member.image && (
                      <Media
                        resource={member.image}
                        fill
                        imgClassName="object-cover transition duration-700 group-hover:scale-105"
                      />
                    )}

                    {/* Dark Overlay Gradient */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

                    {/* Overlay Content */}
                    <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col justify-end">
                      <h3 className="text-2xl font-semibold text-white md:text-3xl">
                        {member.name}
                      </h3>

                      {member.role && (
                        <p className="mt-1 text-sm text-white/70 md:text-base">
                          {member.role}
                        </p>
                      )}

                      {/* Member Social / Profile Links */}
                      {memberLinks.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/20">
                          {memberLinks.map((item, linkIdx) => {
                            if (!item.link) return null
                            return (
                              <CMSLink
                                key={item.id || linkIdx}
                                {...item.link}
                                appearance="ghost"
                                className="h-8 w-8 p-0 rounded-full bg-white/10 hover:bg-white/30 text-white backdrop-blur flex items-center justify-center transition-colors"
                              />
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </Card>
                </SwiperSlide>

              )
            })}
          </Swiper>
        )}
      </div>
    </section>
  )
}

export default LeadershipBlock
