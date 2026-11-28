'use client'

import React from 'react'
import {
  ReusableFacultySection,
  type ReusableFacultyData,
  type ReusableFacultySectionProps,
} from '@/components/reusable/ReusableFacultySection'

export type FacultyInChargeData = ReusableFacultyData

export interface ClubFacultySectionProps extends ReusableFacultySectionProps {}

/**
 * Club Faculty In-Charge Section.
 * Thin wrapper delegating to ReusableFacultySection.
 */
export function ClubFacultySection({ data, className = '', ...rest }: ClubFacultySectionProps) {
  return (
    <ReusableFacultySection
      data={data}
      className={className}
      ariaLabel="Club Faculty Mentor"
      {...rest}
    />
  )
}

export default ClubFacultySection
