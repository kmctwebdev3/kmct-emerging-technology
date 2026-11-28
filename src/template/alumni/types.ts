import type { StaticImageData } from 'next/image'
import type { HeroData } from '@/types/hero.types'
import type { NewsAndEvent } from '@/payload-types'

export interface AlumniStatItem {
  value: string
  label: string
}

export interface AlumniOverviewData {
  eyebrow?: string
  title: string
  description: string
  image?: string | StaticImageData | null
  imageAlt?: string
  imageBadge?: string
  stats?: AlumniStatItem[]
}

export interface AlumniSpotlightMember {
  id?: string
  name: string
  batch?: string
  role?: string
  company?: string
  image?: string | StaticImageData | null
  imageAlt?: string
  linkedin?: string
}

export interface AlumniSpotlightData {
  eyebrow?: string
  title: string
  subtitle?: string
  items: AlumniSpotlightMember[]
}

export interface AlumniEventItem {
  id?: string
  badge?: string
  date?: string
  title: string
  description: string
  image?: string | StaticImageData | null
  imageAlt?: string
  href?: string
}

export interface AlumniEventsData {
  eyebrow?: string
  title: string
  items: AlumniEventItem[]
  events?: AlumniEventItem[]
  viewAllLink?: {
    label: string
    href: string
  }
  pinnedEvents?: (string | NewsAndEvent)[] | null
}

export interface AlumniGalleryItem {
  id?: string
  title?: string
  image?: string | StaticImageData | null
  imageAlt?: string
  badge?: string
}

export interface AlumniGalleryData {
  eyebrow?: string
  title: string
  subtitle?: string
  images: AlumniGalleryItem[]
}

export interface AlumniSectionsVisibility {
  hero?: boolean
  overview?: boolean
  spotlight?: boolean
  events?: boolean
  gallery?: boolean
}

export interface AlumniPageData {
  visibility?: AlumniSectionsVisibility
  hero?: HeroData
  overview?: AlumniOverviewData
  spotlight?: AlumniSpotlightData
  events?: AlumniEventsData
  gallery?: AlumniGalleryData
}
