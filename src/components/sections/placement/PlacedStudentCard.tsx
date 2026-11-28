"use client";

import { OptimizedImage } from "@/components/ui/image";
import { Animate } from "@/components/animations";
import type { PlacedStudentCardItem } from "@/template/placement/types";

export interface PlacedStudentCardProps {
  student: PlacedStudentCardItem;
  delay?: number;
  className?: string;
}

export default function PlacedStudentCard({
  student,
  delay = 0,
  className = "",
}: PlacedStudentCardProps) {
  const roleOrDept = student.role || student.department;
  const batchYearFormatted = student.batchYear
    ? student.batchYear.toUpperCase().startsWith("BATCH") || student.batchYear.startsWith("'")
      ? student.batchYear.toUpperCase()
      : `BATCH '${student.batchYear.slice(-2)}`
    : "";

  return (
    <Animate
      as="div"
      variant="fadeUp"
      delay={delay}
      className={`group flex flex-col rounded-2xl bg-[#F6F5F7] border border-black/[0.03] shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 p-2 sm:p-2.5 ${className}`}
    >
      {/* Student Photo (Inset with clean rounded corners) */}
      <div className="relative aspect-[4/4.6] sm:aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-gray-200">
        {student.studentPhoto ? (
          <OptimizedImage
            src={student.studentPhoto}
            alt={student.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-[50%_15%] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-xs">
            Student Photo
          </div>
        )}
      </div>

      {/* Student Details */}
      <div className="px-1.5 sm:px-2 pt-2.5 sm:pt-3 pb-1 flex flex-col justify-between flex-1">
        <div>
          <h3 className="font-bold text-xs sm:text-sm md:text-[15px] text-dark tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-1">
            {student.name}
          </h3>
          <p className="text-[9px] sm:text-[10px] font-semibold text-muted tracking-wider uppercase mt-0.5 line-clamp-1">
            {roleOrDept}
          </p>
        </div>

        {/* Company & Batch Footer */}
        <div className="mt-3 pt-2 border-t border-black/[0.05] flex items-center justify-between text-[9px] sm:text-[10px]">
          <span className="font-bold text-primary uppercase tracking-wider truncate mr-1.5">
            {student.company}
          </span>
          {batchYearFormatted && (
            <span className="font-medium text-muted uppercase tracking-wider shrink-0">
              {batchYearFormatted}
            </span>
          )}
        </div>
      </div>
    </Animate>
  );
}
