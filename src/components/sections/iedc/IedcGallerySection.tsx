'use client'

import React, { useRef, useState } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import { Carousel, CarouselItem, type CarouselRef } from '@/components/reusable/Carousel'
import type { IedcGalleryData } from '@/template/iedc/types'

export interface IedcGallerySectionProps {
  data: IedcGalleryData
  className?: string
  id?: string
}

/**
 * Captured in Events & Memories (IEDC Gallery) Section.
 * Replicates the reference mockup:
 * - Centered header with eyebrow (GALLERY), title, and descriptive subtitle
 * - 3-column mosaic gallery on desktop matching the mockup
 *   - Column 1: Joyous Hat Toss Milestone (tall vertical photo)
 *   - Column 2: Annual Convocation Ceremony (top) & Campus Nostalgia & Grounds (bottom)
 *   - Column 3: Honoring Scholastic Fellowship (tall vertical photo)
 * - Mobile view powered by the reusable Carousel component with touch & swipe navigation
 * - Synchronized bottom indicator pills tracking active slide
 */
export default function IedcGallerySection({
  data,
  className = '',
  id = 'gallery',
}: IedcGallerySectionProps) {
  const {
    eyebrow = 'GALLERY',
    title = 'Captured in Events & Memories',
    subtitle = 'From unforgettable convocation ceremonies to lively sports matches and campus reunions.',
    images = [],
  } = data || {}

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<CarouselRef>(null)

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  // Fallback images
  const img1 = images[0]?.image || '/assets/iedc/iedc-gallery-1.jpg'
  const img2 = images[1]?.image || '/assets/iedc/iedc-gallery-2.jpg'
  const img3 = images[2]?.image || '/assets/iedc/iedc-gallery-3.jpg'
  const img4 = images[3]?.image || '/assets/iedc/iedc-gallery-4.jpg'

  // Item titles
  const item1Title = images[0]?.title || 'Joyous Hat Toss Milestone'
  const item2Title = images[1]?.title || 'Annual Convocation Ceremony'
  const item3Title = images[2]?.title || 'Campus Nostalgia & Grounds'
  const item4Title = images[3]?.title || 'Honoring Scholastic Fellowship'

  // Column 1: Left Vertical Photo
  const Column1 = (
    <div className="relative w-full h-[360px] sm:h-[400px] md:h-full rounded-[20px] sm:rounded-[22px] overflow-hidden border border-black/[0.04] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group">
      <OptimizedImage
        src={img1}
        alt={images[0]?.imageAlt || item1Title}
        fill
        priority={false}
        sizes="(max-width: 768px) 85vw, 33vw"
        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none">
        {item1Title && (
          <h3 className="text-white text-xs sm:text-[13.5px] md:text-sm font-semibold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] select-none">
            {item1Title}
          </h3>
        )}
      </div>
    </div>
  )

  // Column 2: Center Stack of 2 Photos
  const Column2 = (
    <div className="flex flex-col gap-3.5 sm:gap-4 h-[360px] sm:h-[400px] md:h-full w-full">
      {/* Top Photo */}
      <div className="flex-1 h-[calc(50%-7px)] relative rounded-[20px] sm:rounded-[22px] overflow-hidden border border-black/[0.04] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group">
        <OptimizedImage
          src={img2}
          alt={images[1]?.imageAlt || item2Title}
          fill
          priority={false}
          sizes="(max-width: 768px) 85vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {item2Title && (
          <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none">
            <h3 className="text-white text-xs sm:text-[13px] font-semibold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] select-none">
              {item2Title}
            </h3>
          </div>
        )}
      </div>

      {/* Bottom Photo */}
      <div className="flex-1 h-[calc(50%-7px)] relative rounded-[20px] sm:rounded-[22px] overflow-hidden border border-black/[0.04] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group">
        <OptimizedImage
          src={img3}
          alt={images[2]?.imageAlt || item3Title}
          fill
          priority={false}
          sizes="(max-width: 768px) 85vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {item3Title && (
          <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none">
            <h3 className="text-white text-xs sm:text-[13px] font-semibold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] select-none">
              {item3Title}
            </h3>
          </div>
        )}
      </div>
    </div>
  )

  // Column 3: Right Vertical Photo
  const Column3 = (
    <div className="relative w-full h-[360px] sm:h-[400px] md:h-full rounded-[20px] sm:rounded-[22px] overflow-hidden border border-black/[0.04] bg-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group">
      <OptimizedImage
        src={img4}
        alt={images[3]?.imageAlt || item4Title}
        fill
        priority={false}
        sizes="(max-width: 768px) 85vw, 33vw"
        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none">
        {item4Title && (
          <h3 className="text-white text-xs sm:text-[13.5px] md:text-sm font-semibold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] select-none">
            {item4Title}
          </h3>
        )}
      </div>
    </div>
  )

  return (
    <section id={id} className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2 sm:mb-2.5">
              <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-dark tracking-tight leading-tight mb-3"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13px] md:text-sm text-muted leading-relaxed font-normal max-w-2xl mx-auto"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* DESKTOP VIEW: 3-Column Mosaic Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 sm:gap-5 md:h-[440px] lg:h-[490px]">
          <div className="md:col-span-4 h-full">{Column1}</div>
          <div className="md:col-span-4 h-full">{Column2}</div>
          <div className="md:col-span-4 h-full">{Column3}</div>
        </div>

        {/* MOBILE VIEW: Reusable Carousel Component with Touch-Swipe & Momentum Drag */}
        <div className="md:hidden w-full">
          <Carousel
            ref={carouselRef}
            infinite={false}
            showButtons={false}
            onSlideChange={(slide) => setActiveSlide(slide)}
            trackClassName="gap-4 sm:gap-5 pb-2 snap-x snap-mandatory px-4 -mx-4"
          >
            <CarouselItem className="w-[85vw] max-w-[340px] shrink-0 snap-center">
              {Column1}
            </CarouselItem>
            <CarouselItem className="w-[85vw] max-w-[340px] shrink-0 snap-center">
              {Column2}
            </CarouselItem>
            <CarouselItem className="w-[85vw] max-w-[340px] shrink-0 snap-center">
              {Column3}
            </CarouselItem>
          </Carousel>
        </div>

        {/* Carousel / Indicator Pagination Pills with Automatic Real-Time Tracking */}
        <div
          className="flex items-center justify-center gap-1.5 mt-8 sm:mt-12 md:hidden"
          role="tablist"
          aria-label="Gallery slides"
        >
          {[0, 1, 2].map((idx) => {
            const isActive = activeSlide === idx
            return (
              <button
                key={idx}
                type="button"
                onClick={() => carouselRef.current?.scrollToSlide(idx)}
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to gallery slide ${idx + 1}`}
                className="py-3 px-1.5 cursor-pointer flex items-center justify-center focus:outline-none touch-manipulation group"
              >
                <span
                  className={`h-[2.5px] rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-6 sm:w-7 bg-primary shadow-xs'
                      : 'w-3 sm:w-3.5 bg-gray-300 group-hover:bg-gray-400'
                  }`}
                />
              </button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
