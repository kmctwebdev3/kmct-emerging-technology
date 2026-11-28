'use client'

import React from 'react'
import SectionHeading from '@/components/reusable/SectionHeading'
import { Animate } from '@/components/animations'

export interface ClubsIntroHeaderProps {
  eyebrow?: string
  headingPart1?: string
  headingHighlight?: string
  description?: string
  className?: string
}

export function ClubsIntroHeader({
  eyebrow = '-CLUBS & ASSOCIATIONS-',
  headingPart1 = 'More Than Degree , ',
  headingHighlight = 'Beyond Classroom',
  description = 'As a student, education goes far beyond the curriculum. Our student-driven clubs, associations, and forums empower you to explore passions, organize national-level events, master technical skills, and build lifelong friendships.',
  className = '',
}: ClubsIntroHeaderProps) {
  return (
    <div className={`max-w-4xl mx-auto mb-10 sm:mb-12 md:mb-16 text-center ${className}`}>
      <Animate variant="fadeUp" duration={0.5}>
        <SectionHeading
          level={2}
          eyebrow={eyebrow}
          title={headingPart1?.trim()}
          titleHighlight={headingHighlight?.trim()}
          alignment="center"
          theme="default"
          showLine={false}
          className="text-center"
        />
      </Animate>

      {description && (
        <Animate variant="fadeUp" delay={0.12} duration={0.5}>
          <p className="text-xs sm:text-sm md:text-[14.5px] text-muted leading-relaxed max-w-4xl mx-auto text-center mt-4 sm:mt-5 font-normal">
            {description}
          </p>
        </Animate>
      )}
    </div>
  )
}
