"use client";

import ReusableEventsSection, {
  type ReusableEventsData,
  type ReusableEventItem,
  type ReusableEventsSectionProps,
} from "@/components/reusable/ReusableEventsSection";
import type { DepartmentEventsData } from "@/template/department/types";

export interface DepartmentEventsProps {
  data: DepartmentEventsData;
  className?: string;
}

/**
 * Department Events & News Section.
 * Thin wrapper delegating 100% of presentation, animations, and controls
 * to the DRY, production-grade ReusableEventsSection component.
 */
export default function DepartmentEventsSection({
  data,
  className = "",
}: DepartmentEventsProps) {
  return <div className="pt-12 sm:pt-16 md:pt-20">
    <ReusableEventsSection id="events" data={data} className={className} />
  </div>;
}

export type { ReusableEventsData, ReusableEventItem, ReusableEventsSectionProps };
