import type { ResearchAndDevelopmentPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import ReusableOverviewSection from '@/components/reusable/ReusableOverviewSection'
import ReusableObjectivesSection from '@/components/reusable/ReusableObjectivesSection'
import ReusableFacultySection from '@/components/reusable/ReusableFacultySection'
import ReusableHighlightsSection from '@/components/reusable/ReusableHighlightsSection'
import React from 'react'

export interface ResearchAndDevelopmentTemplateProps {
  data: ResearchAndDevelopmentPageData
  children?: React.ReactNode
}

/**
 * Research & Development (R&D) Cell Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (R&D Cell Header & Banner)
 * 2. ReusableOverviewSection (About The R&D Cell with lab photo on left & narrative on right)
 * 3. ReusableObjectivesSection (Focus Areas: Our Objectives 4-Card Grid)
 * 4. ReusableFacultySection (Faculty Coordinator / Mentorship Message)
 * 5. ReusableHighlightsSection (Captured Moments / Key Highlights 3-Card Grid)
 */
export function ResearchAndDevelopmentTemplate({
  data,
  children,
}: ResearchAndDevelopmentTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showObjectives = data.visibility?.objectives !== false
  const showFaculty = data.visibility?.faculty !== false
  const showHighlights = data.visibility?.highlights !== false

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'Research & Development Hero Background',
  }

  return (
    <main data-template="research-and-development" className="bg-white min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && data.overview && (
        <ReusableOverviewSection
          data={data.overview}
          isImageLeft={true}
          eyebrowStyle="pill"
          imageAspectRatio="aspect-[4/3]"
        />
      )}
      {showObjectives && data.objectives && (
        <ReusableObjectivesSection
          data={data.objectives}
          bgClassName="bg-primary"
        />
      )}
      {showFaculty && data.faculty && (
        <ReusableFacultySection
          data={data.faculty}
          backgroundColor="bg-white"
          accentColor="bg-primary/80"
          headingColor="text-primary"
          eyebrowColor="text-muted"
        />
      )}
      {showHighlights && data.highlights && (
        <ReusableHighlightsSection
          data={data.highlights}
          bgClassName="bg-secondary/40"
          titleClassName="text-primary"
          eyebrowClassName="text-muted"
          eyebrowLineClassName="bg-primary/30"
        />
      )}
      {children}
    </main>
  )
}

export default ResearchAndDevelopmentTemplate
