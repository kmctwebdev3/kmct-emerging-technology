import type { FacilitiesPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  FacilitiesIntroSection,
  FacilitiesGridSection,
} from '@/components/sections/facilities'

import { facilitiesDefaults } from './defaults'

export interface FacilitiesTemplateProps {
  data: FacilitiesPageData
}

/**
 * Facilities Page Template Component.
 * Flow matching the About Us page architecture:
 * 1. ReusableHero (Facilities title, description, dark overlay)
 * 2. FacilitiesIntroSection (Centered eyebrow, title + highlight, description)
 * 3. FacilitiesGridSection (3-column responsive grid with cards, images, titles, arrows)
 */
export function FacilitiesTemplate({ data }: FacilitiesTemplateProps) {
  const safeData = data || facilitiesDefaults
  const showHero = safeData.visibility?.hero !== false
  const showIntro = safeData.visibility?.intro !== false
  const showFacilities = safeData.visibility?.facilities !== false

  return (
    <main data-template="facilities" className="bg-white">
      {showHero && <ReusableHero data={safeData.hero || facilitiesDefaults.hero} />}
      {showIntro && <FacilitiesIntroSection data={safeData.intro || facilitiesDefaults.intro} />}
      {showFacilities && (
        <FacilitiesGridSection
          data={safeData.facilities || facilitiesDefaults.facilities}
          hasIntroAbove={showIntro}
        />
      )}
    </main>
  )
}
