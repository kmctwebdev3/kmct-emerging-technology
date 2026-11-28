'use client'

import React, { useRef, useState } from 'react'
import { Animate, Stagger } from '@/components/animations'
import { ClubCard, type ClubCardProps } from './ClubCard'
import { Carousel, CarouselItem, type CarouselRef } from '@/components/reusable/Carousel'
import { FiCompass, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export interface ClubsGridProps {
  clubs: ClubCardProps[]
  emptyMessage?: string
  className?: string
}

export function ClubsGrid({
  clubs,
  emptyMessage = 'No clubs or associations are currently listed. Please check back soon.',
  className = '',
}: ClubsGridProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<CarouselRef>(null)

  if (!clubs || clubs.length === 0) {
    return (
      <div className={`py-12 text-center max-w-md mx-auto ${className}`}>
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
          <FiCompass className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-semibold text-dark mb-2">No Clubs Found</h3>
        <p className="text-sm text-muted">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* DESKTOP VIEW: Multi-column Grid (md and up) */}
      <div className="hidden md:block">
        <Stagger
          trigger="mount"
          staggerChildren={0.07}
          className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {clubs.map((club, index) => (
            <Animate key={club.slug || index} variant="fadeUp" duration={0.4}>
              <ClubCard
                title={club.title}
                slug={club.slug}
                shortDescription={club.shortDescription}
                cardImage={club.cardImage}
                category={club.category}
                basePath={club.basePath}
              />
            </Animate>
          ))}
        </Stagger>
      </div>

      {/* MOBILE VIEW: Carousel with Left/Right Arrows to Move the Clubs (below md) */}
      <div className="md:hidden w-full">
        <div className="relative">
          <Carousel
            ref={carouselRef}
            showButtons={false}
            infinite={false}
            onSlideChange={(current) => setActiveSlide(current)}
            trackClassName="gap-4 pb-2 snap-x snap-mandatory scroll-smooth"
          >
            {clubs.map((club, index) => (
              <CarouselItem
                key={club.slug || index}
                className="w-[84vw] sm:w-[360px] max-w-sm shrink-0 flex snap-start"
              >
                <div className="w-full h-full">
                  <ClubCard
                    title={club.title}
                    slug={club.slug}
                    shortDescription={club.shortDescription}
                    cardImage={club.cardImage}
                    category={club.category}
                    basePath={club.basePath}
                  />
                </div>
              </CarouselItem>
            ))}
          </Carousel>
        </div>

        {/* Mobile Carousel Navigation Arrows & Slide Counter */}
        {clubs.length > 1 && (
          <div className="flex items-center justify-between mt-5 mb-4 pt-2 px-1">
            {/* Slide Count & Navigation Pills */}
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-dark tracking-wide">
                {String(activeSlide + 1).padStart(2, '0')}
                <span className="text-muted font-normal"> / {String(clubs.length).padStart(2, '0')}</span>
              </span>
              <div className="flex items-center gap-1.5 ml-2">
                {clubs.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => carouselRef.current?.scrollToSlide(idx)}
                    aria-label={`Go to club ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeSlide ? 'w-5 bg-primary' : 'w-1.5 bg-gray-200'
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Previous & Next Arrow Buttons to Move the Clubs */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => carouselRef.current?.scrollPrev()}
                disabled={activeSlide === 0}
                aria-label="Previous club"
                className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-dark transition-all shadow-2xs active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus:outline-none"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => carouselRef.current?.scrollNext()}
                disabled={activeSlide >= clubs.length - 1}
                aria-label="Next club"
                className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center text-white transition-all shadow-2xs active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus:outline-none"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

