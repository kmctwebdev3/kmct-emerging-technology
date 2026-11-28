'use client'

import React from 'react'
import { useField } from '@payloadcms/ui'

export const NavigationDescription: React.FC = () => {
  const { value } = useField<any[]>({ path: 'navigation' })
  const count = Array.isArray(value) ? value.length : 0
  const max = 12

  let message = 'Recommended for desktop: keep the primary navigation concise. Use submenu items to organize related pages.'
  let isWarning = false
  let isMax = false

  if (count >= 12) {
    message = 'Maximum top-level navigation items reached.'
    isMax = true
  } else if (count >= 10) {
    message = 'You are approaching the maximum number of top-level navigation items. Consider grouping related pages under a submenu.'
    isWarning = true
  }

  return (
    <div className="field-description" style={{ marginTop: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem', color: isMax ? '#d32f2f' : isWarning ? '#ed6c02' : '#666' }}>
      <strong>Navigation items: {count} / {max}</strong>
      <p style={{ marginTop: '0.25rem' }}>{message}</p>
    </div>
  )
}
