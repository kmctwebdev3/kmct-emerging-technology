import type { HeroData } from '@/types/hero.types'
import type { ReusableOverviewData } from '@/components/reusable/ReusableOverviewSection'
import type { ReusableObjectivesData } from '@/components/reusable/ReusableObjectivesSection'
import type { ReusableFacultyData } from '@/components/reusable/ReusableFacultySection'
import type { ReusableEventsData } from '@/components/reusable/ReusableEventsSection'

export interface IicKeyObjectiveItem {
  id?: string
  number?: string
  title: string
  description: string
}

export interface IicKeyObjectivesData {
  title?: string
  items: IicKeyObjectiveItem[]
}

export interface IicSectionsVisibility {
  hero?: boolean
  overview?: boolean
  ecosystem?: boolean
  kiic?: boolean
  keyObjectives?: boolean
  faculty?: boolean
  events?: boolean
}

export interface IicPageData {
  hero: HeroData
  overview?: ReusableOverviewData
  ecosystem?: ReusableObjectivesData
  kiic?: ReusableOverviewData
  keyObjectives?: IicKeyObjectivesData
  faculty?: ReusableFacultyData
  events?: ReusableEventsData
  visibility?: IicSectionsVisibility
}


