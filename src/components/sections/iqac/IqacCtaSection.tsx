'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import Link from 'next/link'
import { FiDownload, FiMail, FiPhone } from 'react-icons/fi'
import type { IqacCtaData } from '@/template/iqac/types'

export interface IqacCtaSectionProps {
  data?: IqacCtaData
  className?: string
  id?: string
  bgClassName?: string
}

export default function IqacCtaSection({
  data,
  className = '',
  id = 'iqac-cta',
  bgClassName = 'bg-primary',
}: IqacCtaSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'INTERNAL QUALITY ASSURANCE CELL',
    title = 'Internal Quality Assurance Cell (IQAC)',
    description = 'Ensuring excellence in engineering education through continuous quality enhancement and systemic institutional development.',
    contactEmail,
    contactPhone,
    button = {
      label: 'Download IQAC Report / AQAR',
      href: '/downloads',
    },
    secondaryButton,
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full py-16 sm:py-20 md:py-24 bg-white ${className}`}>
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          className={`w-full ${bgClassName} text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-14 lg:p-16 relative overflow-hidden shadow-xl`}
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.04] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="max-w-2xl">
              {cleanEyebrow && (
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-6 h-px bg-white/40" />
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                    {cleanEyebrow}
                  </span>
                </div>
              )}

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
                {title}
              </h2>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed font-normal mb-6">
                {description}
              </p>

              {/* Direct Contacts */}
              {(contactEmail || contactPhone) && (
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-xs sm:text-sm text-white/90">
                  {contactEmail && (
                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex items-center gap-2 hover:text-white hover:underline transition-colors"
                    >
                      <FiMail className="w-4 h-4 text-white/80" />
                      <span>{contactEmail}</span>
                    </a>
                  )}
                  {contactPhone && (
                    <a
                      href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 hover:text-white hover:underline transition-colors"
                    >
                      <FiPhone className="w-4 h-4 text-white/80" />
                      <span>{contactPhone}</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              {button && button.label && (
                <Link
                  href={button.href || '#'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white text-primary hover:bg-gray-100 font-semibold px-6 sm:px-7 py-3.5 text-xs sm:text-sm shadow-md transition-all hover:scale-105 active:scale-95 text-center"
                >
                  <FiDownload className="w-4 h-4 stroke-[2.2]" />
                  <span>{button.label}</span>
                </Link>
              )}

              {secondaryButton && secondaryButton.label && (
                <Link
                  href={secondaryButton.href || '#'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-6 py-3.5 text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 text-center"
                >
                  <span>{secondaryButton.label}</span>
                </Link>
              )}
            </div>
          </div>
        </Animate>
      </Container>
    </section>
  )
}

