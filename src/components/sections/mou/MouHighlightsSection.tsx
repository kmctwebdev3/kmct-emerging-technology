'use client'

import React from 'react'
import {
  ReusableHighlightsSection,
  type ReusableHighlightsData,
} from '@/components/reusable/ReusableHighlightsSection'
import type { MouHighlightsData } from '@/template/mou/types'

export interface MouHighlightsSectionProps {
  data: MouHighlightsData
  className?: string
  bgClassName?: string
}

/**
 * What Our MoUs Enable (Highlights) Section.
 * Thin wrapper over ReusableHighlightsSection with KMCT brand primary styling.
 */
export default function MouHighlightsSection({
  data,
  className = '',
  bgClassName = 'bg-primary',
}: MouHighlightsSectionProps) {
  return (
    <ReusableHighlightsSection
      data={data as ReusableHighlightsData}
      className={className}
      bgClassName={bgClassName}
    />
  )
}
