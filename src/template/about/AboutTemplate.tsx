import type { AboutPageData } from './types'
import AboutHero from '@/components/reusable/ReusableHero'

import {
  AboutSection,
  AboutStatsSection,
  LeadershipSection,
  OrganogramSection,
  VisionMissionSection,

} from '@/components/sections/aboutUs'

export interface AboutTemplateProps {
  data: AboutPageData
}

/**
 * About Page Template Component.
 * Establishes developer-owned section composition and rendering order:
 * 1. AboutHero
 * 2. AboutIntroduction
 * 3. Stats Strip (4 key metrics)
 * 4. VisionMission
 * 5. Leadership Messages
 * 6. Organogram Banner
 * 7. (Optional) Objectives
 * 8. (Optional) Services
 * 9. (Optional) WhyKIIC
 * 10. (Optional) CTA
 */
export function AboutTemplate({ data }: AboutTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showIntro = data.visibility?.aboutIntroduction !== false
  const showStats = data.visibility?.stats !== false
  const showVisionMission = data.visibility?.visionMission !== false
  const showLeadership = data.visibility?.leadership !== false
  const showOrganogram = data.visibility?.organogram !== false

  return (
    <main data-template="about" className="bg-white">
      {showHero && <AboutHero data={data.hero} />}
      {showIntro && <AboutSection data={data.aboutIntroduction} isImageLeft={false} />}
      {showStats && <AboutStatsSection stats={data.stats} />}
      {showVisionMission && (
        <VisionMissionSection
          data={data.visionMission}
          eyebrow={data.visionMissionHeader?.eyebrow}
          title={data.visionMissionHeader?.title}
        />
      )}
      {showLeadership && <LeadershipSection data={data.leadership} />}
      {showOrganogram && <OrganogramSection data={data.organogram} />}
    </main>
  )
}
