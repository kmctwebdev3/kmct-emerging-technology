"use client";

import { useRef, useState } from "react";
import Container from "@/components/layout/Container";
import { OptimizedImage } from "@/components/ui/image";
import { Animate, Stagger } from "@/components/animations";
import Link from "next/link";
import { Carousel, CarouselItem, type CarouselRef } from "@/components/reusable/Carousel";
import type { DepartmentCoursesData, DepartmentCourseItem } from "@/template/department/types";

export interface DepartmentCoursesProps {
  data: DepartmentCoursesData;
  className?: string;
}

function CourseCard({ course }: { course: DepartmentCourseItem }) {
  return (
    <div className="bg-white rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-lg flex flex-col justify-between text-dark transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group w-full h-full">
      {/* Thumbnail Image */}
      <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden">
        {course.image ? (
          <OptimizedImage
            src={course.image}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 text-xs">
            Course Media
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 md:p-7 flex flex-col grow justify-between bg-white">
        <div>
          {/* Category / Level (plain uppercase text, no box) */}
          {course.badge && (
            <span className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-2 sm:mb-2.5">
              {course.badge}
            </span>
          )}

          {/* Title */}
          <h3 className="text-lg sm:text-[20px] font-bold text-dark leading-snug tracking-tight mb-2 sm:mb-2.5 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          {/* Duration & Meta */}
          <div className="flex items-center gap-1.5 text-xs sm:text-[13px] text-muted font-medium mb-4 sm:mb-6 md:mb-7">
            <span>{course.duration}</span>
            {course.seats && (
              <>
                <span className="text-muted font-normal">·</span>
                <span>{course.seats}</span>
              </>
            )}
          </div>
        </div>

        {/* Explore Link with Subtle Divider */}
        <div className="pt-4 sm:pt-4.5 border-t border-gray-100">
          <Link
            href={course.href || "#"}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-primary transition-all"
          >
            <span>Explore course</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DepartmentCoursesSection({ data, className = "" }: DepartmentCoursesProps) {
  const { eyebrow, title, subtitle, courses = [] } = data;
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<CarouselRef>(null);

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+/, "").trim() : "ACADEMIC PROGRAMMES";

  if (courses.length === 0) return null;

  return (
    <section id="courses" className={`w-full bg-primary py-14 sm:py-20 md:py-28 lg:py-32 text-white ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12 md:mb-16">
          <div className="max-w-xl">
            {cleanEyebrow && (
              <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-3 sm:mb-4">
                <span className="w-5 sm:w-6 h-[1.5px] bg-white/80 inline-block" />
                <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-white/90">
                  {cleanEyebrow}
                </span>
              </Animate>
            )}
            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.06}
              className="text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] font-bold tracking-tight text-white leading-[1.15]"
            >
              {title}
            </Animate>
          </div>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.1}
              className="text-xs sm:text-sm md:text-[14.5px] text-white/90 max-w-lg leading-relaxed md:text-right font-normal"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* DESKTOP VIEW: 3-Column Courses Grid (md and up) */}
        <div className="hidden md:block">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
            {courses.map((course, idx) => (
              <Animate
                as="div"
                key={course.id || idx}
                variant="fadeUp"
                delay={idx * 0.1}
              >
                <CourseCard course={course} />
              </Animate>
            ))}
          </Stagger>
        </div>

        {/* MOBILE VIEW: Touch Carousel with Slide Indicator Dots (below md) */}
        <div className="block md:hidden w-full">
          <div className="relative w-full">
            <Carousel
              ref={carouselRef}
              showButtons={false}
              infinite={false}
              onSlideChange={(current) => setActiveSlide(current)}
              trackClassName="w-full gap-4 pb-2 snap-x snap-mandatory"
            >
              {courses.map((course, idx) => (
                <CarouselItem
                  key={course.id || idx}
                  className="w-full shrink-0 snap-start"
                >
                  <CourseCard course={course} />
                </CarouselItem>
              ))}
            </Carousel>
          </div>

          {/* Indicator Dots matching exact graphic */}
          {courses.length > 1 && (
            <div
              className="flex items-center justify-center gap-2 mt-6 select-none"
              role="tablist"
              aria-label="Course pagination"
            >
              {courses.map((_, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to course ${idx + 1}`}
                    onClick={() => carouselRef.current?.scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ease-out cursor-pointer focus:outline-none ${
                      isActive ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
