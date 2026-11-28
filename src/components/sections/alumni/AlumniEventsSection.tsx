'use client'

import React from 'react'
import ReusableEventsSection, {
  type ReusableEventsData,
  type ReusableEventItem,
  type ReusableEventsSectionProps,
} from '@/components/reusable/ReusableEventsSection'
import type { AlumniEventsData } from '@/template/alumni/types'

export interface AlumniEventsSectionProps {
  data: AlumniEventsData
  className?: string
}

/**
 * Alumni Events & Conferences Section.
 * Delegates 100% of presentation, animations, cards, and carousel controls
 * to the DRY, production-grade ReusableEventsSection component.
 */
export default function AlumniEventsSection({
  data,
  className = '',
}: AlumniEventsSectionProps) {
  return (
    <ReusableEventsSection
      id="events"
      data={data}
      className={`py-14 sm:py-18 md:py-24 ${className}`}
      backgroundColor="bg-secondary/40"
    />
  )
}

export type { ReusableEventsData, ReusableEventItem, ReusableEventsSectionProps }
