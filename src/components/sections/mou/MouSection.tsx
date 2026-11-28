'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { MouIntroductionData } from '@/template/mou/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface MouSectionProps {
  data: MouIntroductionData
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

/**
 * MoU Introduction Section component.
 * Reusable 2-column narrative overview featuring:
 * - Eyebrow with decorative accent bar
 * - Multi-paragraph narrative handling
 * - Layered backdrop offset card styling matching the MoU design mockup
 * - Configurable optional action button via props
 */
export default function MouSection({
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
}: MouSectionProps) {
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
      hasBackdropOffset={true}
      eyebrowStyle="bar"
      className={className}
    />
  )
}
