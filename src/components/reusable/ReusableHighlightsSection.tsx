'use client'

import React, { useState, useRef } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { StaticImageData } from 'next/image'

export interface ReusableHighlightCard {
  id?: string
  title: string
  description?: string
  image: string | StaticImageData | any | null
  imageAlt?: string
}

export interface ReusableHighlightsData {
  eyebrow?: string
  title: string
  items: ReusableHighlightCard[]
}

export interface ReusableHighlightsSectionProps {
  data: ReusableHighlightsData
  className?: string
  /**
   * Tailwind background color class or custom CSS background.
   * Default: 'bg-primary'
   * Examples: 'bg-primary', 'bg-dark', 'bg-[#1e131d]', 'bg-secondary'
   */
  bgClassName?: string
  /**
   * Optional custom title text color class.
   * Default: 'text-white'
   */
  titleClassName?: string
  /**
   * Optional custom eyebrow text color class.
   * Default: 'text-white/90'
   */
  eyebrowClassName?: string
  /**
   * Optional custom eyebrow accent line color class.
   * Default: 'bg-white/40'
   */
  eyebrowLineClassName?: string
}

function resolveImageUrl(image: any): string {
  if (!image) return ''
  if (typeof image === 'string') return image
  if (typeof image === 'object' && image !== null) {
    if (typeof image.url === 'string' && image.url.length > 0) return image.url
    if (typeof image.src === 'string' && image.src.length > 0) return image.src
  }
  return ''
}

/**
 * Highly reusable 3-Card Photo Highlights Section.
 *
 * Used in:
 * - MoU Template ("What Our MoUs Enable")
 * - Research & Development (R&D) Cell Template
 *
 * Features:
 * - Fully customizable background color (`bgClassName`)
 * - Eyebrow heading with animated horizontal accent line
 * - Responsive 3-card layout:
 *   - Desktop: 3-column grid with smooth hover reveal on card descriptions and micro-zoom
 *   - Mobile: Touch-swipe horizontal carousel with snap alignment and active slide tracking
 * - Interactive mobile indicator pills with direct touch/click support
 * - Safe image resolver supporting strings, Payload Media objects, and StaticImageData
 */
export function ReusableHighlightsSection({
  data,
  className = '',
  bgClassName = 'bg-primary',
  titleClassName = 'text-white',
  eyebrowClassName = 'text-white/90',
  eyebrowLineClassName = 'bg-white/40',
}: ReusableHighlightsSectionProps) {
  const {
    eyebrow = 'KEY HIGHLIGHTS',
    title = 'Highlights',
    items = [],
  } = data || {}

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''
  const isLightBg = bgClassName.includes('secondary') || bgClassName.includes('white')

  // Update active indicator as user scrolls or touches on mobile
  const handleScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const scrollLeft = el.scrollLeft
    const firstChild = el.firstElementChild as HTMLElement | null
    const cardWidth = firstChild ? firstChild.offsetWidth + 16 : el.offsetWidth * 0.85
    const index = Math.round(scrollLeft / (cardWidth || 1))
    setActiveSlide(Math.max(0, Math.min(index, items.length - 1)))
  }

  // Smooth scroll to slide when indicator is tapped or clicked
  const scrollToSlide = (idx: number) => {
    setActiveSlide(idx)
    const el = carouselRef.current
    if (!el) return
    const target = el.children[idx] as HTMLElement | undefined
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  return (
    <section className={`w-full ${bgClassName} py-10 sm:py-14 md:py-18 text-white ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 md:mb-14">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-3 sm:mb-4 flex items-center gap-2.5 max-w-full">
              <span className={`text-xs sm:text-[13px] font-semibold tracking-wider uppercase break-words [overflow-wrap:anywhere] max-w-full ${eyebrowClassName}`}>
                {cleanEyebrow}
              </span>
              <span className={`w-8 sm:w-10 h-0.5 inline-block rounded-full shrink-0 ${eyebrowLineClassName}`} />
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-bold tracking-tight leading-[1.22] ${titleClassName}`}
          >
            {title}
          </Animate>
        </div>

        {/* 3-Column Highlights Grid on Desktop / Swipeable Carousel on Mobile */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 sm:gap-5 px-4 -mx-4 pb-3 md:pb-0 md:px-0 md:mx-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-6 lg:gap-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((card: ReusableHighlightCard, index: number) => {
            const isActive = activeSlide === index
            const imageUrl = resolveImageUrl(card.image)

            return (
              <div
                key={card.id || card.title || index}
                onClick={() => scrollToSlide(index)}
                className={`w-[85vw] max-w-85 shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none transition-all duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-90 md:opacity-100'
                }`}
              >
                <div className="group relative w-full aspect-4/3 sm:aspect-square md:aspect-3/4 lg:aspect-4/3 min-h-87.5 sm:min-h-95 lg:min-h-102.5 rounded-[10px] overflow-hidden border border-white/15 bg-black/30 shadow-lg cursor-pointer">
                  {/* Feature Image with hover zoom */}
                  {imageUrl ? (
                    <OptimizedImage
                      src={imageUrl}
                      alt={card.imageAlt || card.title}
                      fill
                      priority={false}
                      sizes="(max-width: 768px) 85vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-white/30 text-xs">
                      No Image Provided
                    </div>
                  )}

                  {/* Bottom Dark Gradient for Legibility */}
                  <div
                    className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent pointer-events-none transition-opacity duration-300 group-hover:from-black/95 group-hover:via-black/55"
                    aria-hidden="true"
                  />

                  {/* Card Content pinned to bottom left */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10 flex flex-col justify-end text-left pointer-events-none">
                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug break-words">
                      {card.title}
                    </h3>

                    {/* Description smoothly reveals on desktop hover OR on active mobile slide */}
                    {card.description && card.description.trim().length > 0 && (
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isActive
                            ? 'grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]'
                            : 'grid-rows-[0fr] md:group-hover:grid-rows-[1fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className={`pt-2 text-xs sm:text-[13px] text-white/90 leading-relaxed font-normal max-w-sm break-words transition-all duration-300 ease-out ${
                              isActive
                                ? 'opacity-100 translate-y-0 md:opacity-0 md:-translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0'
                                : 'opacity-0 -translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0'
                            }`}
                          >
                            {card.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile Carousel / Indicator Pagination Pills with Touch Support */}
        {items.length > 1 && (
          <div
            className="flex md:hidden items-center justify-center gap-1.5 mt-6 sm:mt-8"
            role="tablist"
            aria-label="Highlights slides"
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
                  aria-label={`Go to highlight slide ${idx + 1}`}
                  className="py-3 px-2 cursor-pointer flex items-center justify-center focus:outline-none touch-manipulation group"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ease-out ${
                      isActive
                        ? isLightBg
                          ? 'w-7 sm:w-8 bg-primary shadow-xs'
                          : 'w-7 sm:w-8 bg-white shadow-xs'
                        : isLightBg
                          ? 'w-2 sm:w-2.5 bg-gray-300 group-hover:bg-gray-400'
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

export default ReusableHighlightsSection
