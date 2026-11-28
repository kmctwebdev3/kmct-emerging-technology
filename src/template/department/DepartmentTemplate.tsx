import type { DepartmentPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  DepartmentOverviewSection,
  DepartmentHodSection,
  DepartmentCoursesSection,
  DepartmentFacultySection,
  DepartmentEventsSection,
} from '@/components/sections/department'

export interface DepartmentTemplateProps {
  data: DepartmentPageData
}

/**
 * Department Page Template Component.
 * Composition Order matching KMCT Architecture:
 * 1. ReusableHero
 * 2. DepartmentOverviewSection
 * 3. DepartmentHodSection
 * 4. DepartmentCoursesSection
 * 5. DepartmentFacultySection
 * 6. DepartmentEventsSection
 */
export function DepartmentTemplate({ data }: DepartmentTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showHod = data.visibility?.hod !== false
  const showCourses = data.visibility?.courses !== false
  const showFaculty = data.visibility?.faculty !== false
  const showEvents = data.visibility?.events !== false

  const heroData = {
    title: data.hero.title,
    description: data.hero.description,
    backgroundImage: data.hero.backgroundImage,
    imageAlt: data.hero.imageAlt || data.hero.title,
  }

  return (
    <main data-template="department" className="bg-background">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && <DepartmentOverviewSection data={data.overview} isImageLeft={false} />}
      {showHod && <DepartmentHodSection data={data.hod} />}
      {showCourses && <DepartmentCoursesSection data={data.courses} />}
      {showEvents && <DepartmentEventsSection data={data.events} />}
      {showFaculty && <DepartmentFacultySection data={data.faculty} />}
    </main>
  )
}

