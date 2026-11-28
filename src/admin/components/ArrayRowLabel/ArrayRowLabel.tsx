'use client'

import React from 'react'
import { useRowLabel } from '@payloadcms/ui'

export const ArrayRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ label?: string }>()
  const label = data?.label
  const formattedRow = typeof rowNumber === 'number' ? String(rowNumber + 1).padStart(2, '0') : ''
  
  return <span>{label?.trim() ? label : `Navigation Item ${formattedRow}`}</span>
}

export const ChildRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ label?: string }>()
  const label = data?.label
  const formattedRow = typeof rowNumber === 'number' ? String(rowNumber + 1).padStart(2, '0') : ''

  return <span>{label?.trim() ? label : `Child Item ${formattedRow}`}</span>
}

export const SubChildRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ label?: string }>()
  const label = data?.label
  const formattedRow = typeof rowNumber === 'number' ? String(rowNumber + 1).padStart(2, '0') : ''

  return <span>{label?.trim() ? label : `Sub-item ${formattedRow}`}</span>
}

