'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { AboutIntroductionData } from '@/template/about/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface AboutSectionProps {
  data: AboutIntroductionData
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

export default function AboutSection({
  data,
  className = '',
  id,
  isImageLeft = false,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
}: AboutSectionProps) {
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
