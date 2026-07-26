import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import RichText from '@/components/RichText'

export interface LowImpactHeroProps {
  richText?: DefaultTypedEditorState | null
}

export const LowImpactHero: React.FC<LowImpactHeroProps> = ({ richText }) => {
  return (
    <div className="container mt-16">
      <div className="max-w-3xl">
        {richText && <RichText data={richText} enableGutter={false} />}
      </div>
    </div>
  )
}
