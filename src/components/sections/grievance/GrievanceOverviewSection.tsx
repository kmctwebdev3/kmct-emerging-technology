'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { GrievanceOverviewData } from '@/template/grievance/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface GrievanceOverviewProps {
  data: GrievanceOverviewData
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

export default function GrievanceOverviewSection({
  data,
  className = '',
  id = 'about-cell',
  isImageLeft = false,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
}: GrievanceOverviewProps) {
  return (
    <ReusableOverviewSection
      id={id}
      data={data}
      button={button}
      buttonText={buttonText}
      buttonLink={buttonLink}
      buttonVariant={buttonVariant}
      buttonSize={buttonSize}
      showButtonArrow={showButtonArrow}
      isImageLeft={isImageLeft}
      eyebrowStyle="dash"
      className={className}
    />
  )
}
