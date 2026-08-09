'use client'

import React from 'react'
import { useField, FieldLabel, FieldError } from '@payloadcms/ui'
import Editor from 'react-simple-code-editor'
import { highlight, languages } from 'prismjs'
import 'prismjs/components/prism-markup'
import 'prismjs/themes/prism-tomorrow.css'

export const HtmlCodeEditor: React.FC<{
  path: string
  field: any
  readOnly?: boolean
}> = ({ path, field, readOnly }) => {
  const { value, setValue } = useField<string>({ path })
  const currentValue = typeof value === 'string' ? value : ''

  return (
    <div className="field-type code-editor-field mb-6">
      <FieldLabel label={field?.label || 'HTML / Embed Code'} required={field?.required} />
      <div className="relative mt-2 overflow-hidden rounded-md bg-[#1d1f21] font-mono text-sm text-neutral-100">
        <Editor
          value={currentValue}
          onValueChange={(code) => setValue(code)}
          highlight={(code) => highlight(code || '', languages.markup || languages.plain, 'markup')}
          padding={16}
          disabled={readOnly}
          style={{
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            fontSize: 14,
            minHeight: 220,
            border: '1px solid var(--theme-elevation-100)',
            borderRadius: '6px',
          }}
          className="min-h-55 focus:outline-none"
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
