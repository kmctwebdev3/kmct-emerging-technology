'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { AdmissionOverviewData } from '@/template/admission/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface AdmissionOverviewSectionProps {
  data: AdmissionOverviewData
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

export default function AdmissionOverviewSection({
  data,
  className = '',
  id = 'about-admissions',
  isImageLeft = true,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
}: AdmissionOverviewSectionProps) {
  const defaultBtnText = data?.buttonText || 'Explore programmes'
  const defaultBtnLink = data?.buttonLink || '#seat-matrix'

  return (
    <ReusableOverviewSection
      id={id}
      data={data}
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
