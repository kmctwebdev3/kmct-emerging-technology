'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiDownload } from 'react-icons/fi'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { ProgramSyllabusData } from '@/template/academicprogram/types'

export interface AcademicProgramSyllabusSectionProps {
  data: ProgramSyllabusData
  className?: string
}

export default function AcademicProgramSyllabusSection({
  data,
  className = '',
}: AcademicProgramSyllabusSectionProps) {
  const {
    eyebrow = '— SYLLABUS —',
    title = 'Program Syllabus',
    description = 'Download the complete and up-to-date university program syllabus approved by the Academic Council & APJ Abdul Kalam Technological University for all academic terms.',
    cardBadge = '• APJ ABDUL KALAM TECHNOLOGICAL UNIVERSITY',
    cardTitle = 'University Prescribed Syllabus',
    cardDescription = 'Complete semester-wise detailed syllabus including core course modules, elective baskets, credit breakdowns, laboratory requirements, and continuous evaluation scheme.',
    downloadButtonText = 'Download Complete Syllabus',
    downloadUrl = '/assets/documents/syllabus-complete.pdf',
  } = data || {}

  return (
    <section id="syllabus" className={`w-full bg-secondary/35 py-14 sm:py-18 md:py-20 ${className}`}>
      <Container>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          {eyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2">
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                {eyebrow}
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

        {/* Syllabus Download Card */}
        <div className="max-w-5xl mx-auto">
          <Animate
            variant="fadeUp"
            delay={0.2}
            className=" rounded-[18px] p-10 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6 border border-primary/20 transition-all"
          >
            {/* Left Content */}
            <div className="max-w-xl">
              {cardBadge && (
                <span className="text-[10px] font-semibold text-primary uppercase tracking-wider block mb-2">
                  {cardBadge}
                </span>
              )}
              <h3 className="text-xl sm:text-2xl font-bold text-dark tracking-tight mb-3 group-hover:text-primary transition-colors">
                {cardTitle}
              </h3>
              <p className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal">
                {cardDescription}
              </p>
            </div>

            {/* Right Action */}
            <div className="w-full md:w-auto shrink-0">
              <ButtonLink
                href={downloadUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="w-full md:w-auto rounded-xl px-6 py-3 text-xs sm:text-sm font-semibold shadow-md transition-all hover:shadow-lg hover:scale-[1.02] whitespace-nowrap flex items-center justify-center gap-2"
              >
                <FiDownload className="text-base shrink-0" />
                <span>{downloadButtonText}</span>
              </ButtonLink>
            </div>
          </Animate>
        </div>
      </Container>
    </section>
  )
}
