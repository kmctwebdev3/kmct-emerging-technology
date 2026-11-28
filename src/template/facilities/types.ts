import type { StaticImageData } from 'next/image'

export interface FacilitiesHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt: string
}

export interface FacilitiesIntroData {
  eyebrow?: string
  title: string
  highlightText?: string
  description: string
  paragraphs?: string[]
}

export interface FacilityItem {
  id?: string
  title: string
  description: string
  image: string | StaticImageData | null
  imageAlt?: string
  href?: string
  gallery?: (string | StaticImageData)[]
}

export interface FacilitiesGridData {
  items: FacilityItem[]
}

export interface FacilitiesSectionsVisibility {
  hero?: boolean
  intro?: boolean
  facilities?: boolean
}

export interface FacilitiesPageData {
  hero: FacilitiesHeroData
  intro: FacilitiesIntroData
  facilities: FacilitiesGridData
  visibility?: FacilitiesSectionsVisibility
}
