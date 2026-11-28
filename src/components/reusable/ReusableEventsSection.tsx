"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Container from "@/components/layout/Container";
import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import Link from "next/link";
import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Carousel, CarouselItem, type CarouselRef } from "@/components/reusable/Carousel";
import { Button } from "@/components/reusable/Button";
import type { StaticImageData } from "next/image";
import type { NewsAndEvent } from "@/payload-types";

export interface ReusableEventItem {
  id?: string;
  badge?: string;
  date?: string;
  title: string;
  excerpt?: string;
  description?: string;
  image?: string | StaticImageData | null;
  imageAlt?: string;
  href?: string;
}

export interface ReusableEventsData {
  eyebrow?: string;
  title?: string;
  viewAllLink?: {
    label: string;
    href: string;
  };
  events?: ReusableEventItem[];
  items?: ReusableEventItem[];
  pinnedEvents?: (string | NewsAndEvent)[] | null;
}

export interface ReusableEventsSectionProps {
  id?: string;
  data: ReusableEventsData;
  className?: string;
  readMoreText?: string;
  backgroundColor?: string;
}

/**
 * Universal, reusable News & Events section.
 * Preserves 100% of the UI, responsive chunking, animations, and interactive controls:
 * - 3 cards desktop, 2 tablet, 1 mobile
 * - 16:10 aspect image with frosted category badge & watermark numeral
 * - Date with FiCalendar, line-clamp summary, and CTA link
 * - Interactive slide progress bar with click-to-seek, counter, and navigation arrows
 */
export default function ReusableEventsSection({
  id = "events",
  data,
  className = "",
  readMoreText = "READ THE STORY",
  backgroundColor = "bg-white",
}: ReusableEventsSectionProps) {
  const { eyebrow, title, viewAllLink } = data || {};
  const events = data?.events || data?.items || [];
  const carouselRef = useRef<CarouselRef>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const cleanEyebrow = eyebrow
    ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, "").trim()
    : "AWARDS AND ACHIEVEMENTS";

  // Responsive cards per slide: 3 on desktop, 2 on tablet, 1 on mobile
  const [cardsPerSlide, setCardsPerSlide] = useState(3);

  useEffect(() => {
    const updateCardsPerSlide = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerSlide(1);
      } else if (width < 1024) {
        setCardsPerSlide(2);
      } else {
        setCardsPerSlide(3);
      }
    };

    updateCardsPerSlide();
    window.addEventListener("resize", updateCardsPerSlide);
    return () => window.removeEventListener("resize", updateCardsPerSlide);
  }, []);


  // Chunk events into slides based on cardsPerSlide
  const slides: ReusableEventItem[][] = [];
  for (let i = 0; i < events.length; i += cardsPerSlide) {
    slides.push(events.slice(i, i + cardsPerSlide));
  }
  const totalSlides = Math.max(slides.length, 1);

  // Derive safe active slide index
  const activeSlide = Math.min(currentSlide, Math.max(0, totalSlides - 1));

  const handlePrev = () => {
    carouselRef.current?.scrollPrev();
  };

  const handleNext = () => {
    carouselRef.current?.scrollNext();
  };

  const handleSlideChange = useCallback((slideIndex: number) => {
    setCurrentSlide((prev) => (prev !== slideIndex ? slideIndex : prev));
  }, []);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progressRatio = clickX / rect.width;
    const targetIndex = Math.min(
      totalSlides - 1,
      Math.max(0, Math.floor(progressRatio * totalSlides))
    );
    carouselRef.current?.scrollToSlide(targetIndex);
  };

  if (events.length === 0) return null;

  return (
    <section id={id} className={`w-full ${backgroundColor} ${className}`}>
      <Container>
        {/* Header */}
        <div className="flex items-end justify-between gap-6 mb-8 sm:mb-12 lg:mb-14">
          <div>
            {cleanEyebrow && (
              <Animate
                as="div"
                variant="fadeUp"
                className="flex items-center gap-2.5 mb-3 sm:mb-4 max-w-full"
              >
                <span className="w-5 sm:w-6 h-[1.5px] bg-primary inline-block shrink-0" />
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary break-words [overflow-wrap:anywhere] max-w-full">
                  {cleanEyebrow}
                </span>
              </Animate>
            )}
            {title && (
              <Animate
                as="h2"
                variant="fadeUp"
                delay={0.06}
                className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-dark leading-[1.15]"
              >
                {title}
              </Animate>
            )}
          </div>

          {viewAllLink?.href && (
            <Animate as="div" variant="fadeUp" delay={0.08} className="hidden sm:block">
              <Link
                href={viewAllLink.href}
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary hover:text-dark transition-colors group"
              >
                <span>{viewAllLink.label || "VIEW ALL"}</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Animate>
          )}
        </div>

        {/* Carousel Component */}
        <div className="w-full mb-8 sm:mb-12 lg:mb-14">
          <Carousel
            ref={carouselRef}
            showButtons={false}
            infinite={false}
            onSlideChange={handleSlideChange}
            trackClassName="w-full snap-x snap-mandatory scroll-smooth pb-2"
          >
            {slides.map((pageEvents, sIdx) => (
              <CarouselItem key={sIdx} className="w-full shrink-0 snap-start">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
                  {pageEvents.map((event, idx) => {
                    const globalIdx = sIdx * cardsPerSlide + idx;
                    return (
                      <div
                        key={event.id || globalIdx}
                        className="bg-white rounded-xl sm:rounded-[14px] overflow-hidden border border-gray-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex flex-col justify-between group hover:shadow-lg transition-all duration-300"
                      >
                        {/* Media with Category Badge & Number Watermark */}
                        <div className="relative w-full aspect-16/10 bg-gray-100 overflow-hidden">
                          {event.image ? (
                            <OptimizedImage
                              src={event.image}
                              alt={event.imageAlt || event.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-xs">
                              Event Photo
                            </div>
                          )}

                          {/* Top-Left Category Badge */}
                          {event.badge && (
                            <div className="absolute top-3.5 left-3.5 z-10 bg-white/95 backdrop-blur-xs text-dark text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-xs">
                              {event.badge}
                            </div>
                          )}

                          {/* Bottom-Right Number Indicator */}
                          <div className="absolute bottom-2.5 right-3.5 z-10 font-serif text-lg sm:text-xl font-normal text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] select-none">
                            {String(globalIdx + 1).padStart(2, "0")}
                          </div>
                        </div>

                        {/* Event Body */}
                        <div className="p-5 sm:p-6 md:p-7 flex flex-col grow justify-between bg-white">
                          <div>
                            {/* Date with Calendar Icon */}
                            {event.date && (
                              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                                <FiCalendar className="w-3.5 h-3.5 stroke-[2.2] text-muted" />
                                <span>{event.date}</span>
                              </div>
                            )}

                            {/* Title */}
                            <h3 className="text-lg sm:text-[19px] font-bold text-dark leading-snug tracking-tight mb-2.5 sm:mb-3 group-hover:text-primary transition-colors">
                              {event.title}
                            </h3>

                            {/* Excerpt */}
                            {(event.excerpt || event.description) && (
                              <p className="text-xs sm:text-[13px] text-muted leading-relaxed line-clamp-3 mb-5 sm:mb-6 font-normal">
                                {event.excerpt || event.description}
                              </p>
                            )}
                          </div>

                          {/* Read the Story Link */}
                          <div className="pt-4 border-t border-gray-100">
                            <Link
                              href={event.href || "#"}
                              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-dark transition-colors group/link"
                            >
                              <span>{readMoreText}</span>
                              <span className="transition-transform group-hover/link:translate-x-1">
                                →
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CarouselItem>
            ))}
          </Carousel>
        </div>

        {/* Carousel / Slider Indicator Controls */}
        <div className="flex items-center justify-between gap-3 pb-10 sm:gap-6 pt-4 sm:pt-6">
          {/* Page counter: 01 / 02 */}
          <div className="text-xs sm:text-[13px] font-semibold text-dark tracking-wider select-none shrink-0">
            {String(activeSlide + 1).padStart(2, "0")}{" "}
            <span className="text-muted font-normal mx-0.5">/</span>{" "}
            {String(totalSlides).padStart(2, "0")}
          </div>

          {/* Progress Bar: Dynamically divided equally based on totalSlides */}
          <div
            onClick={handleProgressClick}
            className="grow max-w-3xl h-0.5 bg-gray-200 rounded-full overflow-hidden relative cursor-pointer"
            role="progressbar"
            aria-valuenow={activeSlide + 1}
            aria-valuemin={1}
            aria-valuemax={totalSlides}
          >
            <div
              className="h-full bg-primary rounded-full transition-transform duration-500 ease-out will-change-transform"
              style={{
                width: `${100 / totalSlides}%`,
                transform: `translateX(${activeSlide * 100}%)`,
              }}
            />
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Button
              type="button"
              variant="iconCircleOutline"
              size="iconResponsive"
              onClick={handlePrev}
              disabled={activeSlide === 0}
              aria-label="Previous events"
            >
              <FiChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="iconCircleSolid"
              size="iconResponsive"
              onClick={handleNext}
              disabled={activeSlide >= totalSlides - 1}
              aria-label="Next events"
            >
              <FiChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
