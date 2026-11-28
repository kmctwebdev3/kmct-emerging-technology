import type { StaticImageData } from 'next/image'
import type { HeroData } from '@/types/hero.types'

export interface MouIntroductionData {
  eyebrow?: string
  title: string
  description: string
  image: string | StaticImageData | null
  imageAlt?: string
  button?: {
    label: string
    href: string
  }
  buttonText?: string
  buttonLink?: string
}

export interface MouHighlightCard {
  id?: string
  title: string
  description?: string
  image: string | StaticImageData | null
  imageAlt?: string
}

export interface MouHighlightsData {
  eyebrow?: string
  title: string
  items: MouHighlightCard[]
}

export interface MouCTAData {
  title: string
  description?: string
  buttonText?: string
  buttonLink?: string
}

export interface MouGalleryImage {
  id?: string
  image: string | StaticImageData | null
  imageAlt?: string
  title?: string
}

export interface MouGalleryData {
  eyebrow?: string
  title?: string
  images: MouGalleryImage[]
}

export interface MouSectionsVisibility {
  hero?: boolean
  mouIntroduction?: boolean
  highlights?: boolean
  cta?: boolean
  gallery?: boolean
}

export interface MouPageData {
  hero: HeroData
  mouIntroduction: MouIntroductionData
  highlights: MouHighlightsData
  cta: MouCTAData
  gallery: MouGalleryData
  visibility?: MouSectionsVisibility
}
