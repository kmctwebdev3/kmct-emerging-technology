import type { HeroData } from '@/types/hero.types'

export interface DownloadsHeaderData {
  eyebrow?: string
  title: string
  allLabel?: string
  searchPlaceholder?: string
}

export interface DownloadsPageData {
  hero: HeroData
  header: DownloadsHeaderData
  visibility: {
    hero: boolean
    downloadsList?: boolean
  }
}
