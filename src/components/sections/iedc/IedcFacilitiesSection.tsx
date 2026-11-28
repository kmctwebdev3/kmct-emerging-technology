'use client'

import React, { useRef, useState, useEffect } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { IedcFacilitiesData } from '@/template/iedc/types'

export interface IedcFacilitiesSectionProps {
  data: IedcFacilitiesData
  className?: string
  id?: string
}

/**
 * Awards & Achievements / Facilities Section for IEDC.
 * Replicates the reference mockup:
 * - Brand plum background (`#522839`)
 * - Centered header:
 *   - Eyebrow: `FACILITIES` (faded pink/white, uppercase, tracking-[0.2em])
 *   - Title: `Awards & Achievements` (bold white)
 *   - Subtitle: `Modern infrastructure and world-class facilities to support your learning, growth and overall well-being.`
 * - 3-column card grid on desktop / touch-swipe on mobile:
 *   - Card 1: National Research Excellence Award
 *   - Card 2: Championship Victory in Inter
 *   - Card 3: Social Impact Leadership Award
 * - Rounded-[16px] to rounded-[18px] photos with smooth hover zoom
 * - Clean title & description placed directly below each photo
 */
export default function IedcFacilitiesSection({
  data,
  className = '',
  id = 'facilities',
}: IedcFacilitiesSectionProps) {
  const {
    eyebrow = 'FACILITIES',
    title = 'Awards & Achievements',
    subtitle = 'Modern infrastructure and world-class facilities to support your learning, growth and overall well-being.',
    items = [],
  } = data || {}

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  // Fallback items matching the reference mockup
  const displayItems =
    items && items.length > 0
      ? items
      : [
          {
            id: 'award-1',
            title: 'National Research Excellence Award',
            description:
              'Recognizing outstanding contributions to sustainable technology research.',
            image: '/assets/iedc/iedc-facility-1.jpg',
            imageAlt: 'National Research Excellence Award Presentation',
          },
          {
            id: 'award-2',
            title: 'Championship Victory in Inter',
            description: 'Our varsity team secures the gold in the regional finals.',
            image: '/assets/iedc/iedc-facility-2.jpg',
            imageAlt: 'Championship Victory in Inter Collegiate Competition',
          },
          {
            id: 'award-3',
            title: 'Social Impact Leadership Award',
            description:
              'Honoring our student volunteers for their dedication to local literacy programs.',
            image: '/assets/iedc/iedc-facility-3.jpg',
            imageAlt: 'Social Impact Leadership Award Ceremony',
          },
        ]

  // Track mobile active slide
  const updateActiveSlide = () => {
    const el = carouselRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    if (children.length === 0) return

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

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    el.addEventListener('scroll', updateActiveSlide, { passive: true })
    return () => el.removeEventListener('scroll', updateActiveSlide)
  }, [])

  return (
    <section
      id={id}
      className={`w-full bg-[#522839] py-16 sm:py-20 md:py-24 text-white relative overflow-hidden ${className}`}
    >
      <Container>
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#e0b8c8]">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-tight mb-2.5"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13px] md:text-sm text-white/75 leading-relaxed font-normal max-w-xl mx-auto"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* 3 Cards Grid / Mobile Touch Track */}
        <div
          ref={carouselRef}
          onScroll={updateActiveSlide}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-5 sm:gap-6 px-4 -mx-4 pb-3 select-none md:pb-0 md:px-0 md:mx-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-6 lg:gap-8"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            touchAction: 'pan-x pan-y',
          }}
        >
          {displayItems.map((item, idx) => {
            const cardImg = item.image || `/assets/iedc/iedc-facility-${(idx % 3) + 1}.jpg`
            return (
              <Animate
                key={item.id || idx}
                as="div"
                variant="fadeUp"
                delay={0.1 + idx * 0.08}
                className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none flex flex-col group cursor-pointer transition-opacity duration-300 ${
                  activeSlide === idx ? 'opacity-100' : 'opacity-90 md:opacity-100'
                }`}
                onClick={() => scrollToSlide(idx)}
              >
                {/* Photo with rounded corners and hover zoom */}
                <div className="relative w-full aspect-[16/10] rounded-[16px] sm:rounded-[18px] overflow-hidden bg-black/25 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                  <OptimizedImage
                    src={cardImg}
                    alt={item.imageAlt || item.title}
                    fill
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle inner top-to-bottom shading for visual depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Content placed below image matching reference */}
                <div className="mt-4 sm:mt-5 text-left">
                  <h3 className="text-white text-base sm:text-lg md:text-[19px] font-semibold tracking-tight leading-snug mb-2 group-hover:text-pink-100 transition-colors">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-white/70 text-xs sm:text-[13px] md:text-sm leading-relaxed font-normal">
                      {item.description}
                    </p>
                  )}
                </div>
              </Animate>
            )
          })}
        </div>

        {/* Mobile Swipe Indicators (dots on small screens) */}
        <div
          className="flex md:hidden items-center justify-center gap-1.5 mt-6"
          role="tablist"
          aria-label="Facilities slides"
        >
          {displayItems.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`Go to slide ${idx + 1}`}
              className="py-2 px-1 focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? 'w-6 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            </button>
          ))}
        </div>
      </Container>
    </section>
  )
}
