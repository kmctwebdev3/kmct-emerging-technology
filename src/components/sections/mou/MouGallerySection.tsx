'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { MouGalleryData } from '@/template/mou/types'

export interface MouGallerySectionProps {
  data: MouGalleryData
  className?: string
}

/**
 * MoU Mosaic Gallery Section.
 * Features:
 * - Centered header with subtle uppercase eyebrow and brand plum heading
 * - Asymmetrical 3-column mosaic grid with touch-and-swipe carousel on mobile
 * - Automatic real-time indicator tracking: indicators update in sync as user swipes
 * - Smooth touch & drag navigation without requiring tapping indicators
 * - Tap to center: tapping any inactive card or indicator smoothly scrolls to that slide
 * - Rounded-[10px] corners and smooth hover zoom
 */
export default function MouGallerySection({
  data,
  className = '',
}: MouGallerySectionProps) {
  const {
    eyebrow = 'OUR MANAGEMENT',
    title = 'Gallery',
    images = [],
  } = data || {}

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Mouse drag-to-scroll refs (for desktop responsive mode and mouse users)
  const isMouseDownRef = useRef(false)
  const hasDraggedRef = useRef(false)
  const mouseStartXRef = useRef(0)
  const mouseScrollLeftRef = useRef(0)
  const [isDragging, setIsDragging] = useState(false)

  // Touch tracking refs (to distinguish tap vs swipe gesture)
  const touchStartXRef = useRef(0)
  const hasTouchMovedRef = useRef(false)

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  // Fallbacks mapped by mosaic position
  const img1 = images[0]?.image || '/assets/mou/mou-gallery-1.jpg'
  const img2 = images[1]?.image || '/assets/mou/mou-gallery-2.jpg'
  const img3 = images[2]?.image || '/assets/mou/mou-gallery-3.jpg'
  const img4 = images[3]?.image || '/assets/mou/mou-gallery-4.jpg'
  const img5 = images[4]?.image || '/assets/mou/mou-gallery-5.jpg'

  // Accurately calculate the active slide based on container center & children position
  const updateActiveSlide = useCallback(() => {
    const el = carouselRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    if (children.length === 0) return

    const containerRect = el.getBoundingClientRect()
    const containerCenter = containerRect.left + containerRect.width / 2

    let closestIndex = 0
    let minDistance = Infinity

    children.forEach((child, index) => {
      const childRect = child.getBoundingClientRect()
      const childCenter = childRect.left + childRect.width / 2
      const distance = Math.abs(containerCenter - childCenter)
      if (distance < minDistance) {
        minDistance = distance
        closestIndex = index
      }
    })

    setActiveSlide(closestIndex)
  }, [])

  // Listen to native scroll and resize events with passive listeners
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSlide()
          ticking = false
        })
        ticking = true
      }
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    // Initial calculation
    updateActiveSlide()

    return () => {
      el.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [updateActiveSlide])

  // Smooth scroll to slide when indicator or card is tapped
  const scrollToSlide = (idx: number) => {
    setActiveSlide(idx)
    const el = carouselRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    const target = children[idx]
    if (target) {
      const targetCenter = target.offsetLeft + target.offsetWidth / 2
      const containerCenter = el.clientWidth / 2
      el.scrollTo({
        left: targetCenter - containerCenter,
        behavior: 'smooth',
      })
    }
  }

  // Touch handlers for mobile/tablet swipe
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX
    hasTouchMovedRef.current = false
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const dx = e.touches[0].clientX - touchStartXRef.current
    if (Math.abs(dx) > 8) {
      hasTouchMovedRef.current = true
    }
  }

  const handleTouchEnd = () => {
    setTimeout(updateActiveSlide, 50)
    setTimeout(updateActiveSlide, 150)
    setTimeout(() => {
      hasTouchMovedRef.current = false
    }, 120)
  }

  // Mouse drag handlers (for desktop testing / trackpad)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return // only left click
    const el = carouselRef.current
    if (!el) return

    isMouseDownRef.current = true
    hasDraggedRef.current = false
    mouseStartXRef.current = e.clientX
    mouseScrollLeftRef.current = el.scrollLeft
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current) return
    const el = carouselRef.current
    if (!el) return

    const dx = e.clientX - mouseStartXRef.current
    if (Math.abs(dx) > 5) {
      hasDraggedRef.current = true
      setIsDragging(true)
    }

    if (hasDraggedRef.current) {
      el.scrollLeft = mouseScrollLeftRef.current - dx
    }
  }

  const handleMouseUpOrLeave = () => {
    if (!isMouseDownRef.current) return
    isMouseDownRef.current = false
    setIsDragging(false)
    setTimeout(() => {
      hasDraggedRef.current = false
    }, 100)
  }

  // Safe card click handler: only triggers if user did NOT swipe/drag
  const handleCardClick = (idx: number) => {
    if (hasDraggedRef.current || hasTouchMovedRef.current) {
      return
    }
    if (activeSlide !== idx) {
      scrollToSlide(idx)
    }
  }

  return (
    <section className={`w-full bg-secondary/40 py-14 sm:py-18 md:py-24 ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-primary tracking-tight leading-tight"
          >
            {title}
          </Animate>
        </div>

        {/* 3-Column Asymmetrical Mosaic Grid (Swipeable on touch/mobile, Grid on desktop) */}
        <div
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={`relative flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 px-4 -mx-4 pb-3 select-none md:pb-0 md:px-0 md:mx-0 md:overflow-visible md:grid md:grid-cols-12 md:h-[460px] lg:h-[520px] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab md:cursor-default'
          }`}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {/* Column 1: Left Vertical Feature Photo (Slide 0) */}
          <div
            onClick={() => handleCardClick(0)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 0 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            <div className="group relative w-full h-full rounded-[10px] overflow-hidden border border-black/[0.04] bg-gray-200 shadow-xs pointer-events-none">
              <OptimizedImage
                src={img1}
                alt={images[0]?.imageAlt || images[0]?.title || 'MoU Partnership Signing'}
                fill
                priority={false}
                sizes="(max-width: 768px) 85vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
            </div>
          </div>

          {/* Column 2: Center Stack (Slide 1: Top Wide + 2 Bottom Photos) */}
          <div
            onClick={() => handleCardClick(1)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 flex flex-col gap-4 sm:gap-5 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 1 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            {/* Top Wide Photo */}
            <div className="h-[210px] sm:h-[240px] md:h-[50%]">
              <div className="group relative w-full h-full rounded-[10px] overflow-hidden border border-black/[0.04] bg-gray-200 shadow-xs pointer-events-none">
                <OptimizedImage
                  src={img2}
                  alt={images[1]?.imageAlt || images[1]?.title || 'Collaborative Partnership Team'}
                  fill
                  priority={false}
                  sizes="(max-width: 768px) 85vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
              </div>
            </div>

            {/* Bottom 2 Split Photos */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 h-[150px] sm:h-[160px] md:h-[50%]">
              <div className="group relative w-full h-full rounded-[10px] overflow-hidden border border-black/[0.04] bg-gray-200 shadow-xs pointer-events-none">
                <OptimizedImage
                  src={img3}
                  alt={images[2]?.imageAlt || images[2]?.title || 'Project Meeting Review'}
                  fill
                  priority={false}
                  sizes="(max-width: 768px) 45vw, 17vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
              </div>

              <div className="group relative w-full h-full rounded-[10px] overflow-hidden border border-black/[0.04] bg-gray-200 shadow-xs pointer-events-none">
                <OptimizedImage
                  src={img4}
                  alt={images[3]?.imageAlt || images[3]?.title || 'Industry Discussion Session'}
                  fill
                  priority={false}
                  sizes="(max-width: 768px) 45vw, 17vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Column 3: Right Vertical Feature Photo (Slide 2) */}
          <div
            onClick={() => handleCardClick(2)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 2 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            <div className="group relative w-full h-full rounded-[10px] overflow-hidden border border-black/[0.04] bg-gray-200 shadow-xs pointer-events-none">
              <OptimizedImage
                src={img5}
                alt={images[4]?.imageAlt || images[4]?.title || 'Executive Growth Presentation'}
                fill
                priority={false}
                sizes="(max-width: 768px) 85vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Carousel / Indicator Pagination Pills with Automatic Real-Time Tracking */}
        <div
          className="flex items-center justify-center gap-1.5 mt-6 sm:mt-10 md:hidden"
          role="tablist"
          aria-label="Gallery slides"
        >
          {[0, 1, 2].map((idx) => {
            const isActive = activeSlide === idx
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlide(idx)}
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to gallery slide ${idx + 1}`}
                className="py-3 px-2 cursor-pointer flex items-center justify-center focus:outline-none touch-manipulation group"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-7 sm:w-8 bg-primary shadow-xs'
                      : 'w-2 sm:w-2.5 bg-gray-300 group-hover:bg-gray-400'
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
