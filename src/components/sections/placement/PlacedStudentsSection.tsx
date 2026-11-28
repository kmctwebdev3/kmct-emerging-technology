"use client";

import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";
import type { PlacedStudentsSectionData } from "@/template/placement/types";
import PlacedStudentCard from "./PlacedStudentCard";
import ButtonLink from "@/components/reusable/ButtonLink";

export interface PlacedStudentsSectionProps {
  data: PlacedStudentsSectionData;
  className?: string;
}

export default function PlacedStudentsSection({
  data,
  className = "",
}: PlacedStudentsSectionProps) {
  const {
    eyebrow = "PLACED STUDENTS",
    title = "Where our graduates are building careers",
    subtitle = "Meet some of the students who went from campus to leading companies.",
    showViewAll = true,
    viewAllText = "View all placed students",
    viewAllHref = "/placement/students",
    students = [],
  } = data;

  if (!students || students.length === 0) return null;

  const cleanEyebrow =
    eyebrow && eyebrow.toUpperCase() !== "PLACED STUDENTS"
      ? eyebrow.replace(/^[\s—\-]+/, "").trim()
      : "CAREER RECORDS";

  return (
    <section className={`w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24 ${className}`}>
      <Container>
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            {cleanEyebrow && (
              <Animate as="div" variant="fadeUp" className="flex items-center gap-2 mb-2 sm:mb-2.5">
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-primary">
                  {cleanEyebrow}
                </span>
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.05}
              className="text-2xl sm:text-3xl md:text-[36px] lg:text-[40px] font-bold tracking-tight text-dark leading-[1.2]"
            >
              {title}
            </Animate>

            {subtitle && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.1}
                className="text-xs sm:text-sm md:text-[15px] text-muted max-w-xl leading-relaxed font-normal mt-2 sm:mt-2.5"
              >
                {subtitle}
              </Animate>
            )}
          </div>

          {/* Action Link */}
          {showViewAll && viewAllHref && (
            <Animate as="div" variant="fadeUp" delay={0.15} className="shrink-0 self-start md:self-end">
              <ButtonLink
                href={viewAllHref}
                variant="arrow"
              >
                {viewAllText}
              </ButtonLink>
            </Animate>
          )}
        </div>

        {/* 2-Column Mobile Grid, 4-Column Desktop Grid (Matching Mockup) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6">
          {students.map((student, idx) => (
            <PlacedStudentCard
              key={student.id || `placed-student-${idx}`}
              student={student}
              delay={0.05 * (idx % 4)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
