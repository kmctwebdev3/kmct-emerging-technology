'use client'

import React, { useState, useRef } from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { OptimizedImage } from '@/components/ui/image'
import type { StaticImageData } from 'next/image'

export interface PlacementTrainingCard {
  id?: string
  badge: string
  title: string
  description: string
  image: string | StaticImageData | null
  imageAlt?: string
}

export interface PlacementTrainingData {
  eyebrow?: string
  title: string
  subtitle?: string
  items: PlacementTrainingCard[]
}

export interface PlacementTrainingSectionProps {
  data: PlacementTrainingData
  className?: string
}

export default function PlacementTrainingSection({
  data,
  className = '',
}: PlacementTrainingSectionProps) {
  const {
    eyebrow = 'LIFE AT KMCT',
    title = 'Life at KMCT',
    subtitle,
    items = [],
  } = data || {}

  const [activeIndex, setActiveIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const scrollLeft = el.scrollLeft
    const cardWidth = el.offsetWidth * 0.82
    const index = Math.round(scrollLeft / (cardWidth || 1))
    setActiveIndex(Math.max(0, Math.min(index, items.length - 1)))
  }

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current
    if (!el) return
    const card = el.children[idx] as HTMLElement
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
    setActiveIndex(idx)
  }

  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('—') || eyebrow.startsWith('-')
      ? eyebrow
      : eyebrow.toUpperCase() === 'LIFE AT KMCT'
      ? eyebrow
      : `— ${eyebrow}`
    : ''

  return (
    <section className={`w-full bg-white md:bg-secondary/60 py-12 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
          {formattedEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2">
              <span className="text-[11px] sm:text-xs font-semibold text-primary/85 sm:text-primary tracking-widest uppercase">
                {formattedEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="mt-2 text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed font-normal"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* Mobile View: Horizontal Swipe Carousel with Indicators (Matching Mobile Mockup) */}
        <div className="block md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 px-4 -mx-4 pb-2 scrollbar-none scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {items.map((item: PlacementTrainingCard, index: number) => (
              <div
                key={item.id || item.title || index}
                className="w-[84vw] max-w-[285px] shrink-0 snap-center bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs flex flex-col"
              >
                {/* Card Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100 rounded-t-2xl">
                  <OptimizedImage
                    src={item.image || '/assets/placement/placement-training-workshop.jpg'}
                    alt={item.imageAlt || item.title}
                    fill
                    sizes="(max-width: 768px) 85vw, 300px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {item.badge && (
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1">
                        {item.badge}
                      </span>
                    )}
                    <h3 className="text-sm font-bold text-dark tracking-tight mb-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Indicator Pills Below Carousel (Active pill + Inactive dots) */}
          {items.length > 1 && (
            <div
              className="flex items-center justify-center gap-1.5 mt-4"
              role="tablist"
              aria-label="Slide indicators"
            >
              {items.map((_: PlacementTrainingCard, idx: number) => {
                const isActive = activeIndex === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-6 bg-primary shadow-xs'
                        : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                )
              })}
            </div>
          )}
        </div>

        {/* Desktop View: 3 Training Exposure Cards Grid (UNCHANGED on md+) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {items.map((item: PlacementTrainingCard, index: number) => (
            <Animate
              key={item.id || item.title || index}
              variant="fadeUp"
              delay={0.1 * (index + 1)}
              className="group rounded-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Card Image with Badge Overlay */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100">
                <OptimizedImage
                  src={item.image || '/assets/placement/placement-training-workshop.jpg'}
                  alt={item.imageAlt || item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0" />

                {item.badge && (
                  <div className="absolute bottom-3.5 left-[10px]">
                    <span className="bg-primary/95 backdrop-blur-xs text-white text-[10.5px] font-bold px-3 py-1 rounded-[10px] uppercase tracking-wider shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="mt-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-[17px] font-bold text-dark group-hover:text-primary transition-colors tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            </Animate>
          ))}
        </div>
      </Container>
    </section>
  )
}
