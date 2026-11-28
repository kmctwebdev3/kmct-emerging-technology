import type { PlacementPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import ReusableEventsSection from '@/components/reusable/ReusableEventsSection'
import {
  PlacementOverviewSection,
  PlacementServicesSection,
  PlacementHighlightsSection,
  PlacementProcessSection,
  PlacedStudentsSection,
  PlacementRecruitersSection,
  PlacementTeamSection,
  PlacementCTASection,
} from '@/components/sections/placement'

export interface PlacementTemplateProps {
  data: PlacementPageData
}

/**
 * Placement Page Template Component.
 * Establishes developer-owned section composition and rendering order:
 * 1. ReusableHero (Shape Your Future)
 * 2. PlacementOverviewSection (An education built for a changing world)
 * 3. PlacementServicesSection (Three stages. One meaningful beginning - 9 cards)
 * 4. PlacementHighlightsSection (4 maroon metric cards)
 * 5. PlacementProcessSection (Continuous 5-step horizontal stepper)
 * 6. PlacedStudentsSection (8 placed student cards)
 * 7. PlacementRecruitersSection (Companies that hire from us - 6 official logo cards)
 * 8. ReusableEventsSection (Upcoming Placement Drives & Sessions)
 * 9. PlacementTeamSection (Guide . Mentor . Inspire - Leadership team)
 * 10. PlacementCTASection (Turn your ideas to successful ventures)
 */
export function PlacementTemplate({ data }: PlacementTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showServices = data.visibility?.services !== false
  const showHighlights = data.visibility?.highlights !== false
  const showProcess = data.visibility?.process !== false
  const showPlacedStudents = data.visibility?.placedStudents !== false
  const showRecruiters = data.visibility?.recruiters !== false
  const showEvents =
    data.visibility?.events !== false &&
    !!data.events &&
    ((data.events.events?.length ?? 0) > 0 || (data.events.items?.length ?? 0) > 0)
  const showTeam = data.visibility?.team !== false
  const showCTA = data.visibility?.cta !== false

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'Placement Hero Background',
  }

  return (
    <main data-template="placement" className="bg-white">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && data.overview && <PlacementOverviewSection data={data.overview} />}
      {showServices && data.services && <PlacementServicesSection data={data.services} />}
      {showHighlights && data.highlights && (
        <PlacementHighlightsSection data={data.highlights} />
      )}
      {showProcess && data.process && <PlacementProcessSection data={data.process} />}
      {showPlacedStudents && data.placedStudents && (
        <PlacedStudentsSection data={data.placedStudents} />
      )}
      {showRecruiters && data.recruiters && (
        <PlacementRecruitersSection data={data.recruiters} />
      )}

      {showEvents && data.events && (
        <ReusableEventsSection
          id="events"
          data={data.events}
          className="py-14 sm:py-18 md:py-24"
          backgroundColor="bg-secondary"
        />
      )}

      {showTeam && data.team && <PlacementTeamSection data={data.team} />}
      {showCTA && data.cta && <PlacementCTASection data={data.cta} />}
    </main>
  )
}
