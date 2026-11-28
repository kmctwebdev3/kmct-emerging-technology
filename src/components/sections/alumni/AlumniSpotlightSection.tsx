'use client'

import React, { useState, useRef } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { AlumniSpotlightData, AlumniSpotlightMember } from '@/template/alumni/types'

export interface AlumniSpotlightSectionProps {
  data: AlumniSpotlightData
  className?: string
}

/**
 * Notable Alumni Spotlight Section.
 * Features:
 * - Brand plum/maroon background (bg-primary)
 * - Centered header with eyebrow, title, and descriptive subtitle
 * - 5 spotlight cards with circular portrait avatars
 * - Glassmorphic card styling with border-white/10 and subtle hover lift
 * - Mobile swipeable horizontal carousel with synchronized indicator pills
 */
export default function AlumniSpotlightSection({
  data,
  className = '',
}: AlumniSpotlightSectionProps) {
  const {
    eyebrow = 'SPOTLIGHT',
    title = 'Notable Alumni Spotlight',
    subtitle = "Celebrating our relations — healthcare leaders shaping communities nationwide every day with KMCT's distinctive vision.",
    items = [],
  } = data || {}

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  // Scroll tracking on mobile to keep indicators synchronized
  const updateActiveSlide = () => {
    const el = carouselRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    if (children.length === 0) return

    if (el.scrollLeft <= 15) {
      setActiveSlide(0)
      return
    }

    const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 20
    if (isAtEnd) {
      setActiveSlide(children.length - 1)
      return
    }

    const containerCenter = el.scrollLeft + el.clientWidth / 2
    let closestIndex = 0
    let minDistance = Infinity

    children.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2
      const distance = Math.abs(containerCenter - childCenter)
      if (distance < minDistance) {
        minDistance = distance
        closestIndex = index
      }
    })

    setActiveSlide(closestIndex)
  }

  const scrollToSlide = (idx: number) => {
    setActiveSlide(idx)
    const el = carouselRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    const target = children[idx]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  return (
    <section className={`w-full bg-primary py-16 sm:py-20 md:py-24 text-white ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-tight mb-3 sm:mb-4"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13px] md:text-sm text-white/80 leading-relaxed font-normal max-w-2xl"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* 5-Card Grid on Desktop / Touch Carousel on Mobile */}
        <div
          ref={carouselRef}
          onScroll={updateActiveSlide}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 sm:gap-5 px-4 -mx-4 pb-3 select-none md:pb-0 md:px-0 md:mx-0 md:overflow-visible md:grid md:grid-cols-5 md:gap-4 lg:gap-5"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', touchAction: 'pan-x pan-y' }}
        >
          {items.map((member: AlumniSpotlightMember, index: number) => {
            const isActive = activeSlide === index
            return (
              <div
                key={member.id || member.name || index}
                onClick={() => scrollToSlide(index)}
                className={`w-[75vw] max-w-[260px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none transition-all duration-300 cursor-pointer ${isActive ? 'opacity-100' : 'opacity-90 md:opacity-100'
                  }`}
              >
                <div className="group h-full rounded-[14px] bg-white/[0.08] backdrop-blur-xs border border-white/15 p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-white/[0.14] hover:border-white/30 hover:-translate-y-1 shadow-sm">
                  {/* Circular Avatar */}
                  <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden border-2 border-secondary/10 mb-4 shrink-0 shadow-md">
                    <OptimizedImage
                      src={member.image || '/assets/alumni/alumni-avatar-1.jpg'}
                      alt={member.imageAlt || member.name}
                      fill
                      priority={false}
                      sizes="96px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Name */}
                  <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1">
                    {member.name}
                  </h3>

                  {/* Degree / Batch */}
                  {member.batch && (
                    <span className="text-[11px] sm:text-xs text-secondary/80 font-medium mb-2.5 block">
                      {member.batch}
                    </span>
                  )}

                  {/* Role & Company */}
                  <div className="mt-auto pt-2 border-t border-white/10 w-full">
                    {member.role && (
                      <p className="text-[10px] sm:text-[11px] text-secondary/50 leading-snug line-clamp-1">
                        {member.role}
                      </p>
                    )}
                    {member.company && (
                      <p className="text-[10px] sm:text-[11px] text-secondary/50 leading-snug mt-0.5 line-clamp-1">
                        {member.company}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile Indicator Pills */}
        {items.length > 1 && (
          <div
            className="flex md:hidden items-center justify-center gap-1.5 mt-6 sm:mt-8"
            role="tablist"
            aria-label="Spotlight slides"
          >
            {items.map((_, idx) => {
              const isActive = activeSlide === idx
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  onTouchEnd={(e) => {
                    e.preventDefault()
                    scrollToSlide(idx)
                  }}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to alumni slide ${idx + 1}`}
                  className="py-3 px-2 cursor-pointer flex items-center justify-center focus:outline-none touch-manipulation group"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ease-out ${isActive
                      ? 'w-7 sm:w-8 bg-white shadow-xs'
                      : 'w-2 sm:w-2.5 bg-white/40 group-hover:bg-white/60'
                      }`}
                  />
                </button>
              )
            })}
          </div>
        )}
      </Container>
    </section>
  )
}
