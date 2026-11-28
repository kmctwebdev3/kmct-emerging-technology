'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { AlumniGalleryData } from '@/template/alumni/types'

export interface AlumniGallerySectionProps {
  data: AlumniGalleryData
  className?: string
}

/**
 * Captured in Events & Memories (Alumni Gallery) Section.
 * Features:
 * - Centered header with eyebrow, title, and descriptive subtitle
 * - 3-column mosaic gallery on desktop matching the mockup
 * - Touch-and-swipe carousel on mobile with automatic indicator updating
 * - Safe touch/drag tracking preventing accidental click resets
 * - Badges on each photo (CONVOCATION, ACADEMIC MEET, CAMPUS, GRADUATION)
 * - Rounded-[14px] corners with smooth hover zoom
 */
export default function AlumniGallerySection({
  data,
  className = '',
}: AlumniGallerySectionProps) {
  const {
    eyebrow = 'GALLERY',
    title = 'Captured in Events & Memories',
    subtitle = 'From college reunions to international chapters, explore memories shared by alumni across the globe.',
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

  // Fallback images
  const img1 = images[0]?.image || '/assets/alumni/alumni-gallery-1.jpg'
  const img2 = images[1]?.image || '/assets/alumni/alumni-gallery-2.jpg'
  const img3 = images[2]?.image || '/assets/alumni/alumni-gallery-3.jpg'
  const img4 = images[3]?.image || '/assets/alumni/alumni-gallery-4.jpg'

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
    if (e.button !== 0) return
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
    <section id="gallery" className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-dark tracking-tight leading-tight mb-3"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13px] md:text-sm text-muted leading-relaxed font-normal"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* 3-Column Mosaic Grid / Mobile Swipe Carousel */}
        <div
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={`relative flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 px-4 -mx-4 pb-3 select-none md:pb-0 md:px-0 md:mx-0 md:overflow-visible md:grid md:grid-cols-12 md:h-[480px] lg:h-[540px] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab md:cursor-default'
          }`}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {/* Column 1: Left Vertical Photo (Slide 0) */}
          <div
            onClick={() => handleCardClick(0)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 0 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            <div className="group relative w-full h-full rounded-[14px] overflow-hidden border border-black/[0.06] bg-gray-100 shadow-sm pointer-events-none">
              <OptimizedImage
                src={img1}
                alt={images[0]?.imageAlt || 'Graduation Day Celebration'}
                fill
                priority={false}
                sizes="(max-width: 768px) 85vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />

              {/* Badge */}
              <div className="absolute bottom-4 left-4 z-10 inline-flex items-center">
                <span className="text-[10px] font-bold text-white tracking-wider uppercase select-none">
                  {images[0]?.badge || 'CONVOCATION'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Center Stack (Slide 1: 2 Photos) */}
          <div
            onClick={() => handleCardClick(1)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 flex flex-col gap-4 sm:gap-5 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 1 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            {/* Top Photo */}
            <div className="h-[180px] sm:h-[200px] md:h-[50%]">
              <div className="group relative w-full h-full rounded-[14px] overflow-hidden border border-black/[0.06] bg-gray-100 shadow-sm pointer-events-none">
                <OptimizedImage
                  src={img2}
                  alt={images[1]?.imageAlt || 'Alumni Chapter Meeting'}
                  fill
                  priority={false}
                  sizes="(max-width: 768px) 85vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />

                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center">
                  <span className="text-[10px] font-bold text-white tracking-wider uppercase select-none">
                    {images[1]?.badge || 'ACADEMIC MEET'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Photo */}
            <div className="h-[180px] sm:h-[200px] md:h-[50%]">
              <div className="group relative w-full h-full rounded-[14px] overflow-hidden border border-black/[0.06] bg-gray-100 shadow-sm pointer-events-none">
                <OptimizedImage
                  src={img3}
                  alt={images[2]?.imageAlt || 'KMCT Campus Heritage'}
                  fill
                  priority={false}
                  sizes="(max-width: 768px) 85vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                />

                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center px-3 py-1">
                  <span className="text-[10px] font-bold text-white tracking-wider uppercase select-none">
                    {images[2]?.badge || 'CAMPUS'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Right Vertical Photo (Slide 2) */}
          <div
            onClick={() => handleCardClick(2)}
            className={`w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink md:snap-align-none md:col-span-4 h-[380px] sm:h-[420px] md:h-full transition-all duration-300 cursor-pointer ${
              activeSlide === 2 ? 'opacity-100' : 'opacity-90 md:opacity-100'
            }`}
          >
            <div className="group relative w-full h-full rounded-[14px] overflow-hidden border border-black/[0.06] bg-gray-100 shadow-sm pointer-events-none">
              <OptimizedImage
                src={img4}
                alt={images[3]?.imageAlt || 'Graduation Day Memories'}
                fill
                priority={false}
                sizes="(max-width: 768px) 85vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />

              <div className="absolute bottom-4 left-4 z-10 inline-flex items-center">
                <span className="text-[10px] font-bold text-white tracking-wider uppercase select-none">
                  {images[3]?.badge || 'GRADUATION'}
                </span>
              </div>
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
