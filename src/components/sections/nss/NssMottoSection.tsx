'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'

export interface NssMottoData {
  eyebrow?: string
  title: string
  subtitle?: string
}

export interface NssMottoSectionProps {
  data?: NssMottoData
  className?: string
  id?: string
}

export default function NssMottoSection({
  data,
  className = '',
  id = 'motto',
}: NssMottoSectionProps) {
  const eyebrow = data?.eyebrow || 'OUR MOTTO'
  const title = data?.title || 'NOT ME, BUT YOU'
  const subtitle =
    data?.subtitle || 'NSS — Service to the society for development and social equality'

  return (
    <section id={id} className={`w-full bg-white py-10 sm:py-14 md:py-16 ${className}`}>
      <Container>
        <Animate
          as="div"
          variant="fadeUp"
          className="relative max-w-8xl mx-auto rounded-[20px] sm:rounded-[24px] bg-primary overflow-hidden px-6 sm:px-12 py-12 sm:py-16 text-center text-white shadow-xl shadow-primary/10"
        >
          {/* Subtle Geometric Background Watermark Pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />

          {/* Eyebrow */}
          {eyebrow && (
            <div className="relative z-10 mb-8">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-white">
                {eyebrow}
              </span>
            </div>
          )}

          {/* Quotation Icon */}
          <div className="relative z-10 flex justify-center mb-8 select-none pointer-events-none text-white">
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 fill-current opacity-80"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Main Motto Title */}
          <h2 className="relative z-10 text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-wide text-white mb-10">
            {title}
          </h2>

          {/* Subtitle */}
          {subtitle && (
            <p className="relative z-10 text-xs sm:text-sm md:text-[15px] font-normal text-white max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </Animate>
      </Container>
    </section>
  )
}
