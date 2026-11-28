import type { HeroData } from '@/types/hero.types'

export interface ContactPageData {
  hero: HeroData
  contactInfo: {
    phone: string
    email: string
    address: string
    website: string
  }
  map: {
    showSection?: boolean
    heading: string
    address: string
    directionsUrl?: string
    embedUrl?: string
  }
}
