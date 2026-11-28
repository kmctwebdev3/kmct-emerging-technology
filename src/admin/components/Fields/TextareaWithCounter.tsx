'use client'

import React from 'react'
import { useField, TextareaInput } from '@payloadcms/ui'
import type { StaticDescription, TextareaFieldClientProps } from 'payload'
import { CHARACTER_LIMITS, getLimitByFieldName } from '@/lib/constants/limits'

export const TextareaWithCounter: React.FC<TextareaFieldClientProps> = (props) => {
  const { path, field, readOnly } = props
  const { value, setValue } = useField<string>({ path: path || field.name })

  // Extract explicit limit from admin.description if present (e.g. "max 250 chars")
  let descLimit: number | undefined
  if (typeof field?.admin?.description === 'string') {
    const match = field.admin.description.match(/max\s*(\d+)\s*chars?/i)
    if (match) {
      descLimit = parseInt(match[1], 10)
    }
  }

  const maxLength = descLimit || field?.maxLength || getLimitByFieldName(field?.name, CHARACTER_LIMITS.DESCRIPTION)
  const length = typeof value === 'string' ? value.length : 0
  const isOver = maxLength > 0 && length > maxLength
  const percent = maxLength > 0 ? (length / maxLength) * 100 : 0

  let color = 'var(--theme-elevation-500, #94a3b8)'
  if (isOver || percent >= 100) color = '#ef4444' // red
  else if (percent > 85) color = '#eab308' // yellow

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement> | string) => {
    const rawVal = typeof e === 'object' && e && 'target' in e ? e.target.value : e
    const nextVal = typeof rawVal === 'string' ? rawVal : ''
    setValue(nextVal)
  }

  return (
    <div className="field-type textarea" style={{ marginBottom: '1rem' }}>
      <TextareaInput
        path={path || field.name}
        value={value ?? ''}
        onChange={handleChange}
        readOnly={readOnly}
        label={field?.label}
        required={field?.required}
        placeholder={typeof field?.admin?.placeholder === 'string' ? field.admin.placeholder : undefined}
        description={field?.admin?.description as StaticDescription | undefined}
        rows={field?.admin?.rows}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '0.5rem',
          marginTop: '0.25rem',
          fontSize: '0.75rem',
          color,
          fontWeight: isOver ? 600 : 400,
          transition: 'color 0.15s ease',
        }}
      >
        {isOver && (
          <span style={{ color: '#ef4444', fontSize: '0.7rem' }}>
            Exceeds limit ({length - maxLength} over)
          </span>
        )}
        <span>
          {length} / {maxLength}
        </span>
      </div>
    </div>
  )
}
