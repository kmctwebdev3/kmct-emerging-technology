'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { FiEye, FiTarget, FiCompass } from 'react-icons/fi'
import { Animate, Stagger } from '@/components/animations'
import type { IedcVisionMissionData } from '@/template/iedc/types'

export interface IedcVisionMissionSectionProps {
  data: IedcVisionMissionData
  className?: string
  id?: string
}

export default function IedcVisionMissionSection({
  data,
  className = '',
  id = 'vision-mission',
}: IedcVisionMissionSectionProps) {
  const {
    eyebrow = 'FACILITIES',
    title = 'Vision & Mission',
    items = [],
  } = data || {}

  if (!items || items.length === 0) return null

  const getIcon = (iconName?: string | null) => {
    if (iconName === 'target') return <FiTarget className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.4]" />
    if (iconName === 'rocket' || iconName === 'compass') return <FiCompass className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.4]" />
    return <FiEye className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.4]" />
  }

  return (
    <section id={id} className={`w-full bg-primary py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 sm:mb-14 md:mb-16 max-w-2xl mx-auto">
          {eyebrow && (
            <Animate
              as="p"
              variant="fadeUp"
              className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.25em] text-white/80 mb-3 sm:mb-4"
            >
              {eyebrow}
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-3xl sm:text-4xl md:text-[42px] font-semibold text-white tracking-normal leading-tight"
          >
            {title}
          </Animate>
        </div>

        {/* 2-Column Cards Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-5xl mx-auto">
          {items.map((item, index) => {
            const cleanDesc = item.description?.replace(/^["“]|["”]$/g, '').trim() || ''

            return (
              <Animate
                as="div"
                key={item.id || index}
                variant="fadeUp"
                delay={index * 0.12}
                className="relative rounded-[22px] sm:rounded-[26px] bg-secondary px-8 py-12 sm:px-12 sm:py-14 md:px-14 md:py-16 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Centered Outline Eye Icon */}
                <div className="mb-4 sm:mb-5 flex items-center justify-center text-primary">
                  {getIcon(item.icon)}
                </div>

                {/* Card Title in Serif Font */}
                <h3 className="mb-5 sm:mb-6 font-serif text-xl sm:text-2xl md:text-[26px] font-bold text-primary tracking-normal">
                  {item.title}
                </h3>

                {/* Quoted Description */}
                <p className="text-sm sm:text-[15px] md:text-base leading-relaxed text-dark/90 max-w-md mx-auto italic">
                  &ldquo;{cleanDesc}&rdquo;
                </p>
              </Animate>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}

