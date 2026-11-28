'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate, Stagger } from '@/components/animations'
import type { IedcObjectivesData } from '@/template/iedc/types'

export interface IedcObjectivesSectionProps {
  data: IedcObjectivesData
  className?: string
  id?: string
}

export default function IedcObjectivesSection({
  data,
  className = '',
  id = 'objectives',
}: IedcObjectivesSectionProps) {
  const {
    eyebrow = 'OBJECTIVES',
    title = 'What we aim to achieve',
    items = [],
  } = data || {}

  if (!items || items.length === 0) return null

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-secondary/50 py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 sm:mb-14 max-w-2xl mx-auto">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2.5">
              <span className="w-6 sm:w-8 h-px bg-primary/40" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {cleanEyebrow}
              </span>
              <span className="w-6 sm:w-8 h-px bg-primary/40" />
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-primary tracking-tight leading-tight"
          >
            {title}
          </Animate>
        </div>

        {/* 6-Card 3-Column Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <Animate
              as="div"
              key={item.id || index}
              variant="fadeUp"
              delay={index * 0.08}
              className="group relative bg-white rounded-[14px] sm:rounded-[16px] border border-gray-100 p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-primary/20 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-start"
            >
              {/* Card Title */}
              <h3 className="font-bold text-sm sm:text-[15.5px] text-dark group-hover:text-primary transition-colors duration-200 mb-2 leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal">
                {item.description}
              </p>
            </Animate>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
