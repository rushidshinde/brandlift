import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import type { Media as MediaType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export interface MediumImpactHeroProps {
  sectionId?: string | null
  richText?: DefaultTypedEditorState | null
  links?: Array<{ link: Record<string, any>; id?: string | null }> | null
  alignment?: 'center' | 'left' | 'right' | null
  media?: MediaType | number | null
}

export const MediumImpactHero: React.FC<MediumImpactHeroProps> = ({ sectionId, links, media, richText }) => {
  const caption = typeof media === 'object' && media && 'caption' in media ? (media as Record<string, any>).caption : null

  return (
    <div id={sectionId || undefined} className="">
      <div className="container mb-8">
        {richText && <RichText className="mb-6" data={richText} enableGutter={false} />}

        {Array.isArray(links) && links.length > 0 && (
          <ul className="flex gap-4">
            {links.map(({ link }, i) => {
              return (
                <li key={i}>
                  <CMSLink {...link} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <div className="container ">
        {media && typeof media === 'object' && (
          <div>
            <Media
              className="-mx-4 md:-mx-8 2xl:-mx-16"
              imgClassName=""
              priority
              resource={media}
            />
            {caption ? (
              <div className="mt-3">
                <RichText data={caption as DefaultTypedEditorState} enableGutter={false} />
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}