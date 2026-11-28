'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate, AnimatedCounter } from '@/components/animations'
import type { AlumniOverviewData } from '@/template/alumni/types'

export interface AlumniOverviewSectionProps {
  data: AlumniOverviewData
  className?: string
  isImageLeft?: boolean
}

/**
 * Alumni Overview / Legacy Section.
 * Features:
 * - 2-column responsive layout (Left Image + Right Narrative & Stats)
 * - Convocation feature image with floating "CONVOCATION GRADUATION BATCHES" badge
 * - Eyebrow with leading dash
 * - Multi-paragraph narrative handling
 * - 3-column metric stats strip (25k+ Alumni, 100+ Chapters, 18+ Years)
 */
export default function AlumniOverviewSection({
  data,
  className = '',
  isImageLeft = true,
}: AlumniOverviewSectionProps) {
  const {
    eyebrow = 'ABOUT OUR ASSOCIATION',
    title,
    description,
    image,
    imageAlt,
    imageBadge = 'CONVOCATION & GRADUATION MILESTONES',
    stats = [],
  } = data || {}

  const paragraphs = description
    ? description.split('\n\n').filter((p) => p.trim().length > 0)
    : []

  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('—') || eyebrow.startsWith('-')
      ? eyebrow
      : `— ${eyebrow}`
    : ''

  return (
    <section id="legacy" className={`w-full bg-white py-14 sm:py-18 md:py-24 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Feature Image Column (Left by default) */}
          <div className={`lg:col-span-5 ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
            <Animate
              variant={isImageLeft ? 'fadeRight' : 'fadeLeft'}
              delay={0.15}
              className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] overflow-hidden rounded-[16px] sm:rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100/70 bg-gray-50 group"
            >
              <OptimizedImage
                src={image || '/assets/alumni/alumni-convocation.jpg'}
                alt={imageAlt || title || 'KMCT Alumni Convocation Ceremony'}
                fill
                priority={false}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Floating Convocation Badge on Bottom Left */}
              {imageBadge && (
                <div className="absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-10 inline-flex items-center rounded-[6px] bg-[#522839]/95 backdrop-blur-xs px-3 sm:px-3.5 py-1.5 shadow-md border border-white/10">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-white tracking-wider uppercase select-none">
                    {imageBadge}
                  </span>
                </div>
              )}
            </Animate>
          </div>

          {/* Narrative & Stats Column (Right by default) */}
          <div
            className={`flex flex-col items-start text-left lg:col-span-7 ${
              isImageLeft ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            {formattedEyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-3 sm:mb-3.5 flex items-center">
                <span className="text-xs sm:text-[13px] font-semibold text-primary tracking-wide uppercase">
                  {formattedEyebrow}
                </span>
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.1}
              className="mb-5 sm:mb-6 font-bold text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.22] text-dark tracking-tight"
            >
              {title}
            </Animate>

            {paragraphs.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.2}
                className="space-y-4 text-xs sm:text-[13px] md:text-[13.5px] leading-[1.75] text-[#555] max-w-2xl font-normal"
              >
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </Animate>
            )}

            {/* 3-Column Metrics / Stats Strip with Left Vertical Plum Borders */}
            {stats && stats.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.28}
                className="mt-8 sm:mt-10 w-full grid grid-cols-3 gap-3 sm:gap-6"
              >
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-start border-l-2 border-[#522839]/60 pl-3.5 sm:pl-4"
                  >
                    <span className="font-bold text-xl sm:text-2xl md:text-[26px] lg:text-[28px] text-dark tracking-tight leading-none mb-1.5">
                      <AnimatedCounter value={stat.value} />
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase text-muted/70 font-semibold tracking-wider leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </Animate>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
