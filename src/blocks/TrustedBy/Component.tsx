'use client'

import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'
import { ImageMedia } from '@/components/Media/ImageMedia'
import RichText from '@/components/RichText'

export interface TrustedByBlockProps {
  heading?: DefaultTypedEditorState | null
  logos?: Array<{
    image?: MediaType | number | null
    id?: string | null
  }> | null
  speed?: number | null
}

export const TrustedByBlock: React.FC<TrustedByBlockProps> = ({
  heading,
  logos,
  speed = 25,
}) => {
  const logoItems = Array.isArray(logos) ? logos.filter((item) => Boolean(item.image)) : []

  // Calculate animation duration
  const animationDuration = `${speed || 25}s`

  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-white py-12 md:py-16 text-neutral-950">
      <div className="container">
        {heading && (
          <div className="mb-8 text-center uppercase tracking-[0.2em] text-neutral-400 [&_p]:m-0 [&_p]:text-xs [&_p]:font-medium">
            <RichText data={heading} enableGutter={false} />
          </div>
        )}

        {logoItems.length > 0 && (
          <div className="relative w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex w-max items-center animate-marqueeWillChange"
              style={{ animationDuration }}
            >
              {/* Group 1 */}
              <div className="flex shrink-0 items-center gap-12 md:gap-20 pr-12 md:pr-20">
                {logoItems.map((item, idx) => (
                  <LogoItem key={`g1-${idx}`} item={item} />
                ))}
              </div>

              {/* Group 2 (identical duplicate for seamless infinite loop) */}
              <div className="flex shrink-0 items-center gap-12 md:gap-20 pr-12 md:pr-20" aria-hidden="true">
                {logoItems.map((item, idx) => (
                  <LogoItem key={`g2-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marqueeWillChange {
          animation: marquee 25s linear infinite;
          will-change: transform;
        }
        .animate-marqueeWillChange:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}

function LogoItem({
  item,
}: {
  item: {
    image?: MediaType | number | null
  }
}) {
  if (!item.image || typeof item.image !== 'object') return null

  const altText = item.image.alt || 'Partner Logo'

  return (
    <div className="flex items-center justify-center shrink-0">
      <ImageMedia
        resource={item.image}
        alt={altText}
        imgClassName="h-8 max-h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
      />
    </div>
  )
}
