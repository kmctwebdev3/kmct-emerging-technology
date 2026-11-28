'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { MouCTAData } from '@/template/mou/types'

export interface MouCTASectionProps {
  data: MouCTAData
  className?: string
}

/**
 * Building Partnerships for Progress (CTA Section).
 * Features:
 * - Clean white background
 * - Centered headline in brand primary plum/maroon
 * - Descriptive subtitle for MoU collaboration
 * - Dark plum CTA button with arrow and subtle shadow
 */
export default function MouCTASection({
  data,
  className = '',
}: MouCTASectionProps) {
  const {
    title = 'Building Partnerships for Progress',
    description = 'Explore our Memoranda of Understanding with academic institutions and industry partners that strengthen collaboration, knowledge sharing, and professional development.',
    buttonText = 'View →',
    buttonLink = '#',
  } = data || {}

  return (
    <section className={`w-full bg-white py-16 sm:py-20 md:py-28 ${className}`}>
      <Container>
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <Animate
            as="h2"
            variant="fadeUp"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[40px] font-bold text-primary tracking-tight leading-tight"
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.1}
              className="mt-4 sm:mt-5 text-sm sm:text-[15px] md:text-base text-muted max-w-2xl leading-relaxed font-normal"
            >
              {description}
            </Animate>
          )}

          {buttonText && (
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.2}
              className="mt-6 sm:mt-8"
            >
              <ButtonLink
                href={buttonLink || '#'}
                variant="primary"
                className="px-8 sm:px-10 py-3 sm:py-3.5 rounded-[10px] text-xs sm:text-sm font-medium shadow-[0_10px_25px_-5px_rgba(90,47,67,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(90,47,67,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {buttonText}
              </ButtonLink>
            </Animate>
          )}
        </div>
      </Container>
    </section>
  )
}
