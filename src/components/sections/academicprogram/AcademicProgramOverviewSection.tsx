'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { AcademicProgramOverviewData } from '@/template/academicprogram/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface AcademicProgramOverviewSectionProps {
  data: AcademicProgramOverviewData
  className?: string
  id?: string
  isImageLeft?: boolean
  button?: OverviewButtonConfig
  buttonText?: string
  buttonLink?: string
  buttonVariant?: ButtonLinkVariant
  buttonSize?: ButtonLinkSize
  showButtonArrow?: boolean
}

export default function AcademicProgramOverviewSection({
  data,
  className = '',
  id = 'overview',
  isImageLeft = true,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
}: AcademicProgramOverviewSectionProps) {
  const defaultBtnText = data?.ctaText || 'Explore Syllabus'
  const defaultBtnLink = data?.ctaLink || '#syllabus'

  return (
    <ReusableOverviewSection
      id={id}
      data={data}
      imageBadge={data?.badgeText}
      button={button}
      buttonText={buttonText || (!button ? defaultBtnText : undefined)}
      buttonLink={buttonLink || (!button ? defaultBtnLink : undefined)}
      buttonVariant={buttonVariant}
      buttonSize={buttonSize}
      showButtonArrow={showButtonArrow}
      isImageLeft={isImageLeft}
      eyebrowStyle="dash"
      className={className}
    />
  )
}
