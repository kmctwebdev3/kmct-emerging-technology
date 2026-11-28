import type { HeroData } from '@/types/hero.types'
import type { ReusableOverviewData } from '@/components/reusable/ReusableOverviewSection'
import type { ReusableFacultyData } from '@/components/reusable/ReusableFacultySection'
import type { ReusableHighlightsData } from '@/components/reusable/ReusableHighlightsSection'
import type { ReusableObjectivesData } from '@/components/reusable/ReusableObjectivesSection'

export interface ResearchAndDevelopmentSectionsVisibility {
  hero?: boolean
  overview?: boolean
  objectives?: boolean
  faculty?: boolean
  highlights?: boolean
}

export interface ResearchAndDevelopmentPageData {
  hero: HeroData
  overview: ReusableOverviewData
  objectives?: ReusableObjectivesData
  faculty?: ReusableFacultyData
  highlights?: ReusableHighlightsData
  visibility?: ResearchAndDevelopmentSectionsVisibility
}
