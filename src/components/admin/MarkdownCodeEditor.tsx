'use client'

import React from 'react'
import { useField, FieldLabel, FieldError } from '@payloadcms/ui'
import Editor from 'react-simple-code-editor'
import { highlight, languages } from 'prismjs'
import 'prismjs/components/prism-markup'
import 'prismjs/themes/prism-tomorrow.css'

export const MarkdownCodeEditor: React.FC<{
  path: string
  field: any
  readOnly?: boolean
}> = ({ path, field, readOnly }) => {
  const { value, setValue } = useField<string>({ path })
  const currentValue = typeof value === 'string' ? value : ''

  return (
    <div className="field-type code-editor-field mb-6">
      <FieldLabel label={field?.label || 'Markdown Content'} required={field?.required} />
      <div className="relative mt-2 overflow-hidden rounded-md border-2 border-neutral-400 bg-[#1d1f21] font-mono text-sm text-neutral-100 transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 dark:border-neutral-600">
        <div className="flex items-center justify-between border-b border-neutral-700 bg-[#141517] px-4 py-2 text-xs font-semibold text-neutral-400">
          <span>Markdown Code Editor</span>
          <span className="uppercase tracking-wider">Markdown</span>
        </div>
        <Editor
          value={currentValue}
          onValueChange={(code) => setValue(code)}
          highlight={(code) => highlight(code || '', languages.markup || languages.plain, 'markup')}
          padding={16}
          disabled={readOnly}
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            fontSize: 14,
            minHeight: 350,
          }}
          className="min-h-87.5 focus:outline-none"
        />
      </div>
      {field?.admin?.description && (
        <p className="field-description mt-1 text-xs text-neutral-400">
          {typeof field.admin.description === 'string' ? field.admin.description : ''}
        </p>
      )}
      <FieldError path={path} />
    </div>
  )
}
