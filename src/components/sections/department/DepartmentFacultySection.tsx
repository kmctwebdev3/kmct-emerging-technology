"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Container from "@/components/layout/Container";
import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import { Carousel, CarouselItem, type CarouselRef } from "@/components/reusable/Carousel";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { DepartmentFacultyData, DepartmentFacultyMember } from "@/template/department/types";

export interface DepartmentFacultyProps {
  data: DepartmentFacultyData;
  className?: string;
}

export default function DepartmentFacultySection({
  data,
  className = "",
}: DepartmentFacultyProps) {
  const { eyebrow, title, subtitle, members = [] } = data;

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+/, "").trim() : "OUR FACULTY";

  // -------------------------------------------------------------
  // Mobile / Tablet Carousel State (4 cards: 2 cols x 2 rows)
  // -------------------------------------------------------------
  const mobileCarouselRef = useRef<CarouselRef>(null);
  const [mobileCurrentSlide, setMobileCurrentSlide] = useState(0);

  const mobileSlides: DepartmentFacultyMember[][] = [];
  const mobileCardsPerSlide = 4;
  for (let i = 0; i < members.length; i += mobileCardsPerSlide) {
    mobileSlides.push(members.slice(i, i + mobileCardsPerSlide));
  }
  const totalMobileSlides = Math.max(mobileSlides.length, 1);

  const handleMobileSlideChange = useCallback((slideIndex: number) => {
    setMobileCurrentSlide((prev) => (prev !== slideIndex ? slideIndex : prev));
  }, []);

  const handleMobileProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const target = Math.min(
      totalMobileSlides - 1,
      Math.max(0, Math.floor(ratio * totalMobileSlides))
    );
    mobileCarouselRef.current?.scrollToSlide(target);
  };

  // -------------------------------------------------------------
  // Desktop Sticky Slide State (8 cards: 4 cols x 2 rows)
  // -------------------------------------------------------------
  const desktopCardsPerSlide = 8;
  const totalDesktopSlides = Math.max(1, Math.ceil(members.length / desktopCardsPerSlide));
  const desktopSlides = Array.from({ length: totalDesktopSlides }, (_, i) =>
    members.slice(i * desktopCardsPerSlide, (i + 1) * desktopCardsPerSlide)
  );

  const [activeDesktopSlide, setActiveDesktopSlide] = useState(0);
  const desktopSlideRef = useRef<HTMLDivElement>(null);
  const [desktopViewportHeight, setDesktopViewportHeight] = useState<number | undefined>(undefined);

  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  // Clamping
  useEffect(() => {
    setActiveDesktopSlide((prev) => Math.min(prev, Math.max(0, totalDesktopSlides - 1)));
  }, [totalDesktopSlides]);

  // Measure desktop slide height
  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth >= 1024 && desktopSlideRef.current) {
        setDesktopViewportHeight(desktopSlideRef.current.offsetHeight);
      }
    };

    updateHeight();

    const currentSlide = desktopSlideRef.current;
    if (!currentSlide) return;

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    resizeObserver.observe(currentSlide);
    window.addEventListener("resize", updateHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [desktopSlides]);

  // Desktop Sticky Scroll Driver: only activates on lg screens (>= 1024px)
  useEffect(() => {
    if (totalDesktopSlides <= 1) return;

    let rafId: number | null = null;

    const handleScroll = () => {
      if (window.innerWidth < 1024) return;
      if (rafId !== null) return;

      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!trackRef.current || !stickyRef.current) return;

        const trackRect = trackRef.current.getBoundingClientRect();
        const stickyHeight = stickyRef.current.offsetHeight;
        const totalTrackHeight = trackRef.current.offsetHeight;
        const maxScroll = totalTrackHeight - stickyHeight;

        if (maxScroll <= 0) return;

        const currentScroll = -trackRect.top;
        const progress = Math.max(0, Math.min(1, currentScroll / maxScroll));
        const slice = 1 / totalDesktopSlides;

        setActiveDesktopSlide((prev) => {
          const lower = (prev - 0.08) * slice;
          const upper = (prev + 1.08) * slice;
          if (progress >= lower && progress <= upper) {
            return prev;
          }

          const target = Math.min(
            totalDesktopSlides - 1,
            Math.max(0, Math.floor(progress * totalDesktopSlides))
          );
          return target;
        });
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [totalDesktopSlides]);

  const goToDesktopSlide = useCallback(
    (index: number) => {
      if (!trackRef.current) {
        setActiveDesktopSlide(index);
        return;
      }
      const trackRect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + trackRect.top;
      const stickyHeight = stickyRef.current?.offsetHeight || window.innerHeight;
      const maxScroll = trackRef.current.offsetHeight - stickyHeight;

      if (maxScroll <= 0) {
        setActiveDesktopSlide(index);
        return;
      }

      const targetProgress = (index + 0.5) / totalDesktopSlides;
      const targetY = trackTop + targetProgress * maxScroll;

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
      setActiveDesktopSlide(index);
    },
    [totalDesktopSlides]
  );

  if (members.length === 0) return null;

  const desktopTrackHeight =
    totalDesktopSlides > 1 ? `${100 + (totalDesktopSlides - 1) * 75}vh` : "auto";

  return (
    <>
      {/* ========================================================= */}
      {/* MOBILE & TABLET VIEW: Touch Carousel (hidden on lg and up) */}
      {/* ========================================================= */}
      <section
        className={`block lg:hidden w-full bg-white py-12 sm:py-16 md:py-20 overflow-hidden ${className}`}
      >
        <Container>
          {/* Header */}
          <div className="flex flex-col items-start mb-6 sm:mb-8">
            {cleanEyebrow && (
              <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2.5 sm:mb-3">
                <span className="w-5 sm:w-6 h-[1.5px] bg-primary inline-block" />
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary">
                  {cleanEyebrow}
                </span>
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.06}
              className="text-2xl sm:text-3xl md:text-[36px] font-bold tracking-tight text-dark leading-[1.2] mb-2 sm:mb-3"
            >
              {title}
            </Animate>

            {subtitle && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.1}
                className="text-xs sm:text-sm text-muted max-w-xl leading-relaxed font-normal"
              >
                {subtitle}
              </Animate>
            )}
          </div>

          {/* Mobile Carousel */}
          <div className="w-full">
            <Carousel
              ref={mobileCarouselRef}
              showButtons={false}
              infinite={false}
              onSlideChange={handleMobileSlideChange}
              trackClassName="w-full snap-x snap-mandatory scroll-smooth pb-1"
            >
              {mobileSlides.map((slideMembers, sIdx) => (
                <CarouselItem key={sIdx} className="w-full shrink-0 snap-start">
                  <div className="w-full grid grid-cols-2 gap-x-3.5 sm:gap-x-5 gap-y-4 sm:gap-y-5 py-1">
                    {slideMembers.map((faculty, fIdx) => (
                      <div
                        key={faculty.id || `${sIdx}-${fIdx}`}
                        className="flex flex-col group"
                      >
                        <div className="relative w-full aspect-square max-h-40 sm:max-h-52.5 mx-auto rounded-[14px] sm:rounded-[18px] overflow-hidden bg-gray-100 shadow-2xs border border-gray-100/60">
                          {faculty.image ? (
                            <OptimizedImage
                              src={faculty.image}
                              alt={faculty.imageAlt || faculty.name}
                              fill
                              sizes="(max-width: 640px) 45vw, 30vw"
                              className="object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-xs">
                              Faculty Photo
                            </div>
                          )}
                        </div>

                        <div className="mt-2 sm:mt-2.5 flex flex-col items-start">
                          <h3 className="font-bold text-xs sm:text-sm text-dark tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-1">
                            {faculty.name}
                          </h3>
                          <p className="text-[10.5px] sm:text-xs text-muted font-normal mt-0.5 line-clamp-1">
                            {faculty.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CarouselItem>
              ))}
            </Carousel>
          </div>

          {/* Mobile Slider Controls */}
          {totalMobileSlides > 1 && (
            <div className="flex items-center justify-between gap-3 sm:gap-6 pt-5 sm:pt-6">
              <div className="text-xs sm:text-[13px] font-semibold text-dark tracking-wider select-none shrink-0">
                {String(mobileCurrentSlide + 1).padStart(2, "0")}{" "}
                <span className="text-gray-400 font-normal mx-0.5">/</span>{" "}
                {String(totalMobileSlides).padStart(2, "0")}
              </div>

              <div
                onClick={handleMobileProgressClick}
                className="grow max-w-xs sm:max-w-md h-0.5 bg-gray-200 rounded-full overflow-hidden relative cursor-pointer"
                role="progressbar"
                aria-valuenow={mobileCurrentSlide + 1}
                aria-valuemin={1}
                aria-valuemax={totalMobileSlides}
              >
                <div
                  className="h-full bg-primary rounded-full transition-transform duration-500 ease-out will-change-transform"
                  style={{
                    width: `${100 / totalMobileSlides}%`,
                    transform: `translateX(${mobileCurrentSlide * 100}%)`,
                  }}
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => mobileCarouselRef.current?.scrollPrev()}
                  disabled={mobileCurrentSlide === 0}
                  aria-label="Previous faculty page"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary border border-muted flex items-center justify-center text-muted transition-colors shadow-2xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus:outline-none"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => mobileCarouselRef.current?.scrollNext()}
                  disabled={mobileCurrentSlide >= totalMobileSlides - 1}
                  aria-label="Next faculty page"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary border border-muted flex items-center justify-center text-white transition-colors shadow-2xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus:outline-none"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ========================================================= */}
      {/* DESKTOP VIEW: Interactive Sticky Scroll (hidden below lg)  */}
      {/* ========================================================= */}
      <div
        ref={trackRef}
        className="hidden lg:block relative w-full"
        style={{ height: desktopTrackHeight }}
      >
        <section
          ref={stickyRef}
          className={`w-full bg-white sticky top-0 z-20 flex flex-col justify-center overflow-hidden py-12 lg:py-16 xl:py-20 ${className}`}
        >
          <Container>
            {/* Header */}
            <div className="flex flex-col items-start mb-6 lg:mb-8">
              {cleanEyebrow && (
                <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2 sm:mb-3">
                  <span className="w-5 sm:w-6 h-[1.5px] bg-primary inline-block" />
                  <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary">
                    {cleanEyebrow}
                  </span>
                </Animate>
              )}

              <Animate
                as="h2"
                variant="fadeUp"
                delay={0.06}
                className="text-3xl lg:text-[40px] font-bold tracking-tight text-dark leading-[1.2] mb-2 sm:mb-3"
              >
                {title}
              </Animate>

              {subtitle && (
                <Animate
                  as="p"
                  variant="fadeUp"
                  delay={0.1}
                  className="text-sm md:text-[14.5px] text-muted max-w-xl leading-relaxed font-normal"
                >
                  {subtitle}
                </Animate>
              )}
            </div>

            {/* Vertical Slide Viewport + Right-Side Indicators */}
            <div className="relative flex items-center gap-6 lg:gap-8">
              <div
                className="flex-1 overflow-hidden relative"
                style={{
                  height: desktopViewportHeight ? `${desktopViewportHeight}px` : "auto",
                }}
              >
                <div
                  className="flex flex-col transition-transform duration-600 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{
                    transform: desktopViewportHeight
                      ? `translateY(-${activeDesktopSlide * desktopViewportHeight}px)`
                      : `translateY(-${activeDesktopSlide * 100}%)`,
                  }}
                >
                  {desktopSlides.map((slideMembers, sIdx) => (
                    <div
                      key={sIdx}
                      ref={sIdx === 0 ? desktopSlideRef : undefined}
                      className="w-full shrink-0"
                      style={{
                        height: desktopViewportHeight ? `${desktopViewportHeight}px` : undefined,
                      }}
                    >
                      <div className="grid grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-5 lg:gap-y-6 py-1">
                        {slideMembers.map((faculty, fIdx) => (
                          <div
                            key={faculty.id || `${sIdx}-${fIdx}`}
                            className="flex flex-col group cursor-pointer"
                          >
                            <div className="relative w-full aspect-square max-h-47.5 xl:max-h-55 mx-auto rounded-[20px] sm:rounded-[22px] overflow-hidden bg-gray-100 shadow-xs border border-gray-100/60">
                              {faculty.image ? (
                                <OptimizedImage
                                  src={faculty.image}
                                  alt={faculty.imageAlt || faculty.name}
                                  fill
                                  sizes="25vw"
                                  className="object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-xs">
                                  Faculty Photo
                                </div>
                              )}
                            </div>

                            <div className="mt-2.5 sm:mt-3 flex flex-col items-start">
                              <h3 className="font-bold text-sm md:text-[15px] text-dark tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-1">
                                {faculty.name}
                              </h3>
                              <p className="text-xs text-muted font-normal mt-0.5 line-clamp-1">
                                {faculty.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right-Side Vertical Indicators */}
              {totalDesktopSlides > 1 && (
                <div
                  className="flex flex-col items-center justify-center gap-1.5 sm:gap-2 shrink-0 select-none py-2"
                  role="tablist"
                  aria-label="Faculty pagination"
                >
                  {Array.from({ length: totalDesktopSlides }).map((_, idx) => {
                    const isActive = idx === activeDesktopSlide;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => goToDesktopSlide(idx)}
                        className="group p-2 -my-0.5 flex items-center justify-center cursor-pointer focus:outline-none transition-transform hover:scale-110 active:scale-95"
                        aria-label={`Scroll to faculty page ${idx + 1}`}
                      >
                        <span
                          className={`w-1.25 sm:w-1.5 rounded-full transition-all duration-500 block ${isActive
                            ? "h-10 sm:h-12 bg-[#84294C] shadow-xs"
                            : "h-6 sm:h-7 bg-[#E2E8F0] group-hover:bg-[#CBD5E1]"
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}

