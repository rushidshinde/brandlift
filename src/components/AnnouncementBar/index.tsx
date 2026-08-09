import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import RichText from '@/components/RichText'
import { cn } from '@/lib/utils'

export interface AnnouncementBarProps {
  content?: DefaultTypedEditorState | null
  theme?: 'dark' | 'light' | null
}

const themeClasses: Record<string, { container: string; prose: string }> = {
  dark: {
    container: 'border-b border-neutral-800 bg-neutral-950 text-white',
    prose: 'prose-p:text-white prose-a:text-white',
  },
  light: {
    container: 'border-b border-neutral-200 bg-neutral-100 text-neutral-950',
    prose: 'prose-p:text-neutral-950 prose-a:text-neutral-950',
  },
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  content,
  theme = 'dark',
}) => {
  if (!content) return null

  const activeTheme = themeClasses[theme || 'dark'] || themeClasses.dark

  return (
    <div className={cn('px-4 py-3 text-center text-sm relative z-50', activeTheme.container)}>
      <div className="container">
        <RichText
          data={content}
          enableGutter={false}
          className={cn(
            'prose-p:m-0 prose-p:text-sm prose-p:inline prose-a:font-medium prose-a:underline prose-a:underline-offset-4 hover:prose-a:no-underline **:inline',
            activeTheme.prose,
          )}
        />
      </div>
    </div>
  )
}


export default AnnouncementBar
