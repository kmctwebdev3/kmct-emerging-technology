import React from 'react'
import type { IedcPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import ReusableEventsSection from '@/components/reusable/ReusableEventsSection'
import {
  IedcOverviewSection,
  IedcVisionMissionSection,
  IedcObjectivesSection,
  IedcFacilitiesSection,
  IedcTeamSection,
  IedcGallerySection,
} from '@/components/sections/iedc'

export interface IedcTemplateProps {
  data: IedcPageData
  children?: React.ReactNode
}

/**
 * Innovation and Entrepreneurship Development Centre (IEDC) Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (Where Students Ideas Become Ventures)
 * 2. IedcOverviewSection (A platform for innovation and student-led problem solving)
 * 3. IedcVisionMissionSection (Vision & Mission on dark plum background)
 * 4. IedcObjectivesSection (What we aim to achieve - 6 cards grid)
 * 5. ReusableEventsSection (Latest from IEDC - Activities & Events Carousel)
 * 6. IedcFacilitiesSection (Awards & Achievements - 3 cards on plum background)
 * 7. IedcBannerSection (Accent Statement Banner on brand plum)
 * 8. IedcTeamSection (Meet Our Team - 3-column layout with 8 members)
 * 9. IedcGallerySection (Captured in Events & Memories - 3-column mosaic gallery)
 */
export function IedcTemplate({ data, children }: IedcTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showVisionMission = data.visibility?.visionMission !== false
  const showObjectives = data.visibility?.objectives !== false
  const showActivities =
    data.visibility?.activities !== false &&
    !!data.activities &&
    ((data.activities.events?.length ?? 0) > 0 || (data.activities.items?.length ?? 0) > 0)
  const showFacilities = data.visibility?.facilities !== false
  const showBanner = data.visibility?.banner !== false
  const showTeam = data.visibility?.team !== false
  const showGallery = data.visibility?.gallery !== false

  const heroData = {
    title: data.hero?.title || 'Where Students Ideas Become Ventures',
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'KMCT IEDC Innovation Hub',
  }

  return (
    <main data-template="iedc" className="bg-background min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && data.overview && <IedcOverviewSection data={data.overview} />}
      {showVisionMission && data.visionMission && (
        <IedcVisionMissionSection data={data.visionMission} />
      )}
      {showObjectives && data.objectives && <IedcObjectivesSection data={data.objectives} />}
      {showActivities && data.activities && (
        <ReusableEventsSection
          id="activities"
          data={data.activities}
          className="py-14 sm:py-18 md:py-24"
        />
      )}
      {showFacilities && data.facilities && <IedcFacilitiesSection data={data.facilities} />}
      {showTeam && data.team && <IedcTeamSection data={data.team} />}
      {showGallery && data.gallery && <IedcGallerySection data={data.gallery} />}
      {children}
    </main>
  )
}

export default IedcTemplate
