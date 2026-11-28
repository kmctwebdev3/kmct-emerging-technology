'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiDownload } from 'react-icons/fi'

export interface CommitteeDocumentData {
  enabled?: boolean
  eyebrow?: string
  title?: string
  pdf?: any
}

export interface ClubDocumentBannerProps {
  data?: CommitteeDocumentData | null
  className?: string
}

export function ClubDocumentBanner({ data, className = '' }: ClubDocumentBannerProps) {
  if (!data || data.enabled === false) {
    return null
  }

  const rawPdfUrl =
    typeof data.pdf === 'object' && data.pdf?.url
      ? data.pdf.url
      : typeof data.pdf === 'string' && data.pdf.trim().length > 0
        ? data.pdf
        : '#'

  const cleanEyebrow = data.eyebrow
    ? data.eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim()
    : 'COLLEGE STRUCTURE'

  const title = data.title || 'Committee PDF'

  return (
    <section className={`w-full bg-white pb-12 sm:pb-16 md:pb-20 lg:pb-24 pt-2 sm:pt-4 ${className}`} aria-label={title}>
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          duration={0.5}
          className="w-full max-w-8xl mx-auto rounded-xl sm:rounded-2xl border border-primary/10 bg-primary/5 px-4 sm:px-7 md:px-10 py-4 sm:py-5 md:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 shadow-2xs"
        >
          {/* Left Title and Eyebrow */}
          <div>
            <span className="text-[10px] sm:text-[11px] md:text-xs font-bold uppercase tracking-wider text-primary block mb-1">
              {cleanEyebrow}
            </span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-dark tracking-tight">
              {title}
            </h3>
          </div>

          {/* Right Action Download Button */}
          <div className="shrink-0 w-full sm:w-auto flex items-center justify-end">
            <div className="hidden sm:block h-10 w-px bg-primary/10 mr-6 sm:mr-8 shrink-0" />
            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-lg sm:rounded-xl bg-primary hover:bg-primary/90 px-5 sm:px-6 py-3 text-xs sm:text-[13px] font-medium text-white shadow-xs transition-all duration-200"
            >
              <FiDownload className="w-4 h-4 shrink-0 text-white" />
              <span className="w-px h-3.5 bg-white/25 shrink-0" />
              <span className="tracking-wide">Download PDF</span>
            </a>
          </div>
        </Animate>
      </Container>
    </section>
  )
}
