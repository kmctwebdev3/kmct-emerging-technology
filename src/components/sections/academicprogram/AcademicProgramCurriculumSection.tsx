'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiDownload } from 'react-icons/fi'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { ProgramCurriculumData, CurriculumSchemeItem } from '@/template/academicprogram/types'

export interface AcademicProgramCurriculumSectionProps {
  data: ProgramCurriculumData
  className?: string
}

export default function AcademicProgramCurriculumSection({
  data,
  className = '',
}: AcademicProgramCurriculumSectionProps) {
  const {
    eyebrow = '— CURRICULUM ARCHITECTURE',
    title = 'Curriculum',
    description = 'KTU-regulated semester-wise scheme and comprehensive academic credit structure.',
    schemes = [],
  } = data || {}

  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('—') || eyebrow.startsWith('-')
      ? eyebrow
      : `— ${eyebrow}`
    : ''

  return (
    <section id="curriculum" className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          {formattedEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2 max-w-full">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider break-words [overflow-wrap:anywhere] max-w-full">
                {formattedEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight mb-2.5"
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-sm text-muted leading-relaxed font-normal"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* Schemes Stack */}
        <div className="max-w-5xl mx-auto space-y-4">
          {schemes.map((scheme: CurriculumSchemeItem, index: number) => (
            <Animate
              key={scheme.id || scheme.title || index}
              variant="fadeUp"
              delay={0.1 + index * 0.1}
              className="bg-secondary/40 hover:bg-secondary/20 transition-colors border border-gray-200/70 rounded-[14px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm group"
            >
              {/* Left Details */}
              <div>
                <span className="text-[10px] font-semibold text-muted uppercase tracking-wider block mb-1">
                  {scheme.regulationBadge}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-primary tracking-tight transition-colors">
                  {scheme.title}
                </h3>
                <p className="text-xs text-dark mt-1 font-normal">
                  {scheme.fileInfo}
                </p>
              </div>

              {/* Right Download Button */}
              <div className="w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
                <ButtonLink
                  href={scheme.downloadUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="w-full sm:w-auto rounded-lg px-5 py-3 sm:py-2.5 text-xs font-semibold sm:font-medium shadow-sm transition-all hover:shadow group-hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <FiDownload className="text-base sm:text-sm shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <span className="hidden sm:inline">Click here to download</span>
                  <span className="inline sm:hidden">Download Syllabus (PDF)</span>
                </ButtonLink>
              </div>
            </Animate>
          ))}
        </div>
      </Container>
    </section>
  )
}
