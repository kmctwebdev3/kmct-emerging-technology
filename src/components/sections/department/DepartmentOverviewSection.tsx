'use client'

import React from 'react'
import ReusableOverviewSection, {
  type OverviewButtonConfig,
} from '@/components/reusable/ReusableOverviewSection'
import type { DepartmentOverviewData } from '@/template/department/types'
import type { ButtonLinkVariant, ButtonLinkSize } from '@/components/reusable/ButtonLink'

export interface DepartmentOverviewProps {
  data: DepartmentOverviewData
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

export default function DepartmentOverviewSection({
  data,
  className = '',
  id = 'overview',
  isImageLeft = false,
  button,
  buttonText,
  buttonLink,
  buttonVariant,
  buttonSize,
  showButtonArrow,
}: DepartmentOverviewProps) {
  const actionButton = button || data?.cta || data?.button

  return (
    <ReusableOverviewSection
      id={id}
      data={data}
      imageBadge={data?.imageBadge}
      button={
        actionButton
          ? {
              label: actionButton.label,
              href: actionButton.href || '#courses',
            }
          : undefined
      }
      buttonText={buttonText}
      buttonLink={buttonLink}
      buttonVariant={buttonVariant}
      buttonSize={buttonSize}
      showButtonArrow={showButtonArrow}
      isImageLeft={isImageLeft}
      eyebrowStyle="bar"
      className={className}
    />
  )
}
