'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { PlacementOverviewData } from '@/template/placement/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface PlacementOverviewSectionProps {
  data: PlacementOverviewData
  className?: string
  id?: string
  button?: OverviewButtonConfig
  buttonText?: string
  buttonLink?: string
  buttonVariant?: ButtonLinkVariant
  buttonSize?: ButtonLinkSize
  showButtonArrow?: boolean
  isImageLeft?: boolean
}

export default function PlacementOverviewSection({
  data,
  className = '',
  id,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
  isImageLeft,
}: PlacementOverviewSectionProps) {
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
