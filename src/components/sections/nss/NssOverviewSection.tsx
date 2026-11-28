'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { StaticImageData } from 'next/image'

export interface NssOverviewData {
  eyebrow?: string
  title: string
  description?: string
  paragraphs?: string[]
  image?: string | StaticImageData | null
  imageAlt?: string
  unitBadge?: string
  badge?: string
}

export interface NssOverviewSectionProps {
  data: NssOverviewData
  className?: string
  id?: string
}

/**
 * NSS Overview Section Component:
 * Matches the reference design with:
 * - Left column: High-resolution rounded photograph of NSS Health Camp (aspect-4/3).
 * - Right column: Clean "ABOUT NSS" eyebrow (no dash), bold heading, multi-paragraph narrative,
 *   and the rounded "NSS Unit 710" pill tag at the bottom.
 */
export default function NssOverviewSection({
  data,
  className = '',
  id = 'overview',
}: NssOverviewSectionProps) {
  const {
    eyebrow = 'ABOUT NSS',
    title = 'A platform for innovation and student–led problem solving',
    description = '',
    paragraphs: propParagraphs,
    image = '/assets/nss/nss-overview.jpg',
    imageAlt = 'NSS Medical and Community Outreach Camp',
    unitBadge = 'NSS Unit 710',
    badge,
  } = data || {}

  // Resolve paragraphs: prefer array, fallback to double-newline string
  const paragraphs = React.useMemo(() => {
    if (propParagraphs && propParagraphs.length > 0) {
      return propParagraphs.filter((p) => typeof p === 'string' && p.trim().length > 0)
    }
    if (description && typeof description === 'string') {
      return description.split('\n\n').filter((p) => p.trim().length > 0)
    }
    return []
  }, [propParagraphs, description])

  const imageSource =
    typeof image === 'string' && image.trim().length > 0
      ? image
      : (image as any)?.src || (image as any)?.url || '/assets/nss/nss-overview.jpg'

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''
  const displayBadge = unitBadge || badge || 'NSS Unit 710'

  return (
    <section id={id} className={`w-full bg-white py-14 sm:py-18 md:py-24 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Featured Image Column (Left) */}
          <div className="lg:col-span-5 w-full order-1">
            <Animate
              variant="fadeRight"
              delay={0.15}
              className="relative w-full max-w-lg mx-auto lg:max-w-none"
            >
              <div className="relative w-full aspect-[6/5] overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-[0_12px_36px_rgba(0,0,0,0.08)] bg-gray-50 border border-gray-100/60">
                <OptimizedImage
                  src={imageSource}
                  alt={imageAlt || title || 'NSS Medical and Community Outreach Camp'}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Animate>
          </div>

          {/* Narrative Text Column (Right) */}
          <div className="flex flex-col items-start text-left lg:col-span-7 order-2">
            {cleanEyebrow && (
              <Animate
                as="p"
                variant="fadeUp"
                className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-primary mb-3 sm:mb-3.5"
              >
                {cleanEyebrow}
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.08}
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-dark tracking-tight leading-[1.2] mb-5 sm:mb-6 max-w-xl"
            >
              {title}
            </Animate>

            {paragraphs.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.16}
                className="space-y-4 text-xs sm:text-[13.5px] md:text-[14px] leading-[1.75] text-muted max-w-2xl font-normal"
              >
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </Animate>
            )}

            {/* NSS Unit Badge / Pill tag */}
            {displayBadge && (
              <Animate as="div" variant="fadeUp" delay={0.24} className="mt-6 sm:mt-7">
                <span className="inline-block px-4 sm:px-5 py-2 sm:py-2.5 rounded-[6px] bg-[#f6f0f2] text-primary text-xs sm:text-[13px] font-semibold tracking-wide border border-primary/10 select-none">
                  {displayBadge}
                </span>
              </Animate>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
