'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { PlacementHighlightsData, PlacementHighlightItem } from '@/template/placement/types'

export interface PlacementHighlightsSectionProps {
  data: PlacementHighlightsData
  className?: string
}

export default function PlacementHighlightsSection({
  data,
  className = '',
}: PlacementHighlightsSectionProps) {
  const {
    eyebrow = 'HOW WE PREPARE STUDENTS',
    title = 'Three steps. One meaningful beginning.',
    subtitle,
    items = [],
  } = data || {}

  return (
    <section className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          {eyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-[11px] sm:text-xs font-bold text-primary tracking-[0.18em] uppercase">
                {eyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-dark tracking-tight"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="mt-3 text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* 4 Deep Maroon Preparation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {items.map((item: PlacementHighlightItem, index: number) => {
            const stepNum = item.stepNumber || `${index + 1}`
            const cardTitle = item.title || item.label || 'Training Module'
            const cardDescription = item.description || item.value || ''

            return (
              <Animate
                key={item.id || item.stepNumber || index}
                variant="fadeUp"
                delay={0.08 * (index + 1)}
                className="group bg-primary text-white rounded-2xl p-7 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-start min-h-[220px] sm:min-h-[240px]"
              >
                {/* Number Badge at Top-Left: dark translucent rounded square */}
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white text-sm font-medium mb-6 sm:mb-7 shrink-0">
                  {stepNum}
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-3 leading-snug">
                  {cardTitle}
                </h3>

                {/* Description */}
                {cardDescription && (
                  <p className="text-xs sm:text-[13px] md:text-[13.5px] text-white/80 leading-relaxed font-normal">
                    {cardDescription}
                  </p>
                )}
              </Animate>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
