import React from 'react'
import { cn } from '@/lib/utils'

export interface HTMLEmbedBlockProps {
  html?: string | null
  className?: string
}

export const HTMLEmbedBlock: React.FC<HTMLEmbedBlockProps> = ({ html, className }) => {
  if (!html) return null

  return (
    <div
      className={cn('html-embed-block w-full', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export default HTMLEmbedBlock
