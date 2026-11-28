'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { PlacementProcessData, PlacementProcessStep } from '@/template/placement/types'

export interface PlacementProcessSectionProps {
  data: PlacementProcessData
  className?: string
}

export default function PlacementProcessSection({
  data,
  className = '',
}: PlacementProcessSectionProps) {
  const {
    eyebrow = 'PLACEMENT PROCESS',
    title = 'From registration to offer.',
    subtitle,
    steps = [],
  } = data || {}

  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('—') || eyebrow.startsWith('-')
      ? eyebrow
      : `— ${eyebrow}`
    : ''

  return (
    <section className={`w-full bg-primary text-white py-16 sm:py-20 md:py-24 relative overflow-hidden ${className}`}>
      {/* Subtle decorative background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />

      <Container>
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          {formattedEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-xs sm:text-[13px] font-semibold text-white/70 tracking-wide uppercase">
                {formattedEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight"
          >
            {title}
          </Animate>

        </div>

        {/* 5-Step Continuous Stepper Timeline */}
        <div className="relative">
          {/* Continuous Horizontal Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[9px] left-3 right-3 h-[2px] bg-white/20 z-0" />

          {/* Stepper items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-4 relative z-10">
            {steps.map((step: PlacementProcessStep, index: number) => (
              <Animate
                key={step.stepNumber || step.title || index}
                variant="fadeUp"
                delay={0.1 * (index + 1)}
                className="flex flex-col relative"
              >
                {/* Node & Step Index */}
                <div className="flex items-center gap-3 lg:block mb-3 sm:mb-4">
                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm border-4 border-primary">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-xs font-bold text-white/60 tracking-wider uppercase lg:mt-3 lg:block">
                    {step.stepNumber || `0${index + 1}`}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="text-sm sm:text-base font-bold text-white mb-1.5 tracking-tight">
                  {step.title}
                </h3>
              </Animate>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
