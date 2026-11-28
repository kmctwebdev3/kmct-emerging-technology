'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { PlacementCTAData } from '@/template/placement/types'

export interface PlacementCTASectionProps {
  data: PlacementCTAData
  className?: string
}

export default function PlacementCTASection({
  data,
  className = '',
}: PlacementCTASectionProps) {
  const {
    title = 'TURN YOUR IDEAS TO SUCCESSFUL VENTURES',
    description = 'Empower your engineering journey with top-tier placements, industry-recognized certifications, and personalized mentorship at KMCT.',
    buttonText = 'Apply Now',
    buttonLink = '/admission',
  } = data || {}

  return (
    <section className={`w-full bg-white py-14 sm:py-18 md:py-20 ${className}`}>
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          className="w-full bg-primary rounded-2xl md:rounded-3xl px-7 py-9 sm:px-10 sm:py-12 md:px-14 md:py-14 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-14 shadow-xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />

          {/* Left Text */}
          <div className="flex-1 text-center lg:text-left relative z-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-bold text-white mb-3 leading-tight tracking-tight ">
              {title}
            </h2>
            {description && (
              <p className="text-white/85 text-xs sm:text-sm md:text-[14.5px] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {description}
              </p>
            )}
          </div>

          {/* Right Button */}
          {buttonText && (
            <div className="shrink-0 relative z-10">
              <ButtonLink
                href={buttonLink || '/admission'}
                variant="header"
                size="md"
                className="px-9 sm:px-11 py-3 text-xs sm:text-sm font-bold text-primary bg-white rounded-xl shadow-md hover:scale-105 hover:bg-gray-50 transition-all duration-300"
              >
                {buttonText}
              </ButtonLink>
            </div>
          )}
        </Animate>
      </Container>
    </section>
  )
}
