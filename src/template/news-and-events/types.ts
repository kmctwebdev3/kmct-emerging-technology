import type { HeroData } from '@/types/hero.types'

export interface NewsAndEventsGridData {
  eyebrow?: string
  title: string
}

export interface NewsAndEventsPageData {
  hero: HeroData
  grid: NewsAndEventsGridData
  visibility: {
    hero: boolean
    grid?: boolean
  }
}
