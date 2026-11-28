import type { HeroData } from '@/types/hero.types'

export interface BlogGridData {
  eyebrow?: string
  title: string
}

export interface BlogPageData {
  hero: HeroData
  grid: BlogGridData
  visibility: {
    hero: boolean
    grid?: boolean
    cta?: boolean
  }
  cta?: {
    title: string
    description: string
    buttonLabel: string
    buttonLink: string
  }
}
