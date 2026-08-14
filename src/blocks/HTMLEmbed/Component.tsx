import React from 'react'
import { cn } from '@/lib/utils'

export interface HTMLEmbedBlockProps {
  sectionId?: string | null
  html?: string | null
  className?: string
}

export const HTMLEmbedBlock: React.FC<HTMLEmbedBlockProps> = ({ sectionId, html, className }) => {
  if (!html) return null

  return (
    <div
      id={sectionId || undefined}
      className={cn('html-embed-block w-full', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export default HTMLEmbedBlock
