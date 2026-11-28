import type { GrievancePageData } from './types'
import { grievanceDefaults } from './defaults'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  GrievanceOverviewSection,
  GrievanceFormSection,
} from '@/components/sections/grievance'

export interface GrievanceTemplateProps {
  data?: GrievancePageData
}

/**
 * Grievance Page Template Component.
 * Composition Order matching KMCT Architecture:
 * 1. ReusableHero (Hero Banner with Background)
 * 2. GrievanceOverviewSection (About The Cell & Legal Mandate)
 * 3. GrievanceFormSection (Confidential Filing Portal & Information Card)
 */
export function GrievanceTemplate({ data }: GrievanceTemplateProps) {
  // Normalize at the boundary: safe fallback without polluting the JSX
  const pageData = data || grievanceDefaults

  const showHero = pageData.visibility?.hero !== false
  const showOverview = pageData.visibility?.overview !== false
  const showForm = pageData.visibility?.form !== false

  const heroData = {
    title: pageData.hero.title,
    description: pageData.hero.description,
    backgroundImage: pageData.hero.backgroundImage,
    imageAlt: pageData.hero.imageAlt || pageData.hero.title,
  }

  return (
    <main data-template="grievance" className="bg-white">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && <GrievanceOverviewSection data={pageData.overview} />}
      {showForm && <GrievanceFormSection data={pageData.form} />}
    </main>
  )
}
