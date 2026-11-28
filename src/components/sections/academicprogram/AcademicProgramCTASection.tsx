'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { ProgramCTAData } from '@/template/academicprogram/types'

export interface AcademicProgramCTASectionProps {
  data: ProgramCTAData
  className?: string
}

export default function AcademicProgramCTASection({
  data,
  className = '',
}: AcademicProgramCTASectionProps) {
  const {
    title = 'Ready to lead the future?',
    description = 'Applications for the academic year 2026–27 are now open. Secure your place among the next generation of technical leaders.',
    buttonText = 'Apply Now',
    buttonLink = '/admission',
  } = data || {}

  return (
    <section id="cta" className={`w-full bg-white py-16 sm:py-20 md:py-24 text-center ${className}`}>
      <Container>
        <div className="max-w-xl mx-auto flex flex-col items-center">
          {/* Subtle Rocket Icon matching mockup */}
          <Animate as="div" variant="fadeUp" className="mb-3 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-primary/8 flex items-center justify-center text-primary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-primary rotate-[-45deg]"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
            </div>
          </Animate>

          <Animate
            as="h2"
            variant="fadeUp"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary tracking-tight mb-3"
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.1}
              className="text-xs sm:text-sm text-muted leading-relaxed font-normal mb-8 max-w-md"
            >
              {description}
            </Animate>
          )}

          {buttonText && (
            <Animate as="div" variant="fadeUp" delay={0.15} className="w-full sm:w-auto">
              <ButtonLink
                href={buttonLink || '/admission'}
                variant="primary"
                size="md"
                className="w-full sm:w-auto rounded-[10px] sm:rounded-full px-8 py-3 text-xs sm:text-sm font-semibold shadow-md transition-all hover:shadow-lg hover:scale-[1.02] flex items-center justify-center"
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

