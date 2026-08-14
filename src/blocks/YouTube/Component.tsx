'use client'

import React from 'react'
import { YouTubeEmbed } from '@next/third-parties/google'
import { cn } from '@/lib/utils'

export interface YouTubeBlockProps {
  sectionId?: string | null
  url?: string | null
  title?: string | null
  aspectRatio?: '16/9' | '9/16' | '4/3' | '1/1' | null
  controls?: boolean | null
  autoplay?: boolean | null
  mute?: boolean | null
  loop?: boolean | null
  rel?: boolean | null
  startTime?: number | null
  endTime?: number | null
  className?: string
}

export function extractYouTubeVideoId(input?: string | null): string | null {
  if (!input) return null
  const trimmed = input.trim()

  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/,
  )
  if (match && match[1]) return match[1]

  if (/^[\w-]{11}$/.test(trimmed)) return trimmed

  return null
}

const aspectRatioClasses: Record<string, string> = {
  '16/9': 'aspect-video w-full',
  '9/16': 'aspect-[9/16] w-full max-w-[380px] mx-auto',
  '4/3': 'aspect-[4/3] w-full',
  '1/1': 'aspect-square w-full max-w-[500px] mx-auto',
}

export const YouTubeBlock: React.FC<YouTubeBlockProps> = ({
  sectionId,
  url,
  title,
  aspectRatio = '16/9',
  controls = true,
  autoplay = false,
  mute = false,
  loop = false,
  rel = false,
  startTime,
  endTime,
  className,
}) => {
  const videoId = extractYouTubeVideoId(url)

  if (!videoId) return null

  // Build YouTube player parameter query string
  const paramsList: string[] = []
  if (controls === false) paramsList.push('controls=0')
  if (autoplay) paramsList.push('autoplay=1')
  if (mute) paramsList.push('mute=1')
  if (loop) paramsList.push('loop=1')
  if (rel === false) paramsList.push('rel=0')
  if (typeof startTime === 'number' && startTime > 0) paramsList.push(`start=${startTime}`)
  if (typeof endTime === 'number' && endTime > 0) paramsList.push(`end=${endTime}`)

  const paramsString = paramsList.join('&')
  const activeAspectClass = aspectRatioClasses[aspectRatio || '16/9'] || aspectRatioClasses['16/9']

  return (
    <div id={sectionId || undefined} className={cn('youtube-block-container my-6 w-full', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 shadow-md dark:border-neutral-800',
          activeAspectClass,
          // Force lite-youtube web component & iframe to stretch 100% full size in parent div
          '[&_lite-youtube]:absolute! [&_lite-youtube]:inset-0! [&_lite-youtube]:h-full! [&_lite-youtube]:w-full! [&_lite-youtube]:max-w-none!',
          '[&_iframe]:absolute! [&_iframe]:inset-0! [&_iframe]:h-full! [&_iframe]:w-full! [&_iframe]:max-w-none!',
        )}
      >
        <YouTubeEmbed
          videoid={videoId}
          params={paramsString}
          style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; max-width: 100%; border: 0;"
        />
      </div>

      {title && (
        <p className="mt-3 text-center text-sm font-medium text-neutral-600 dark:text-neutral-400">
          {title}
        </p>
      )}
    </div>
  )
}

export default YouTubeBlock
