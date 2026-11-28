import type { HeroData } from '@/types/hero.types'

export interface ClubsIntroData {
  eyebrow?: string
  headingPart1?: string
  headingHighlight?: string
  description?: string
}

export interface ClubsAndAssociationsPageData {
  hero: HeroData
  intro: ClubsIntroData
  visibility: {
    hero: boolean
    intro: boolean
  }
}
