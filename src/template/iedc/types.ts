import type { StaticImageData } from 'next/image'
import type { HeroData } from '@/types/hero.types'
import type { NewsAndEvent } from '@/payload-types'

export interface IedcOverviewData {
  eyebrow?: string
  title: string
  description: string
  image?: string | StaticImageData | null
  imageAlt?: string
  imageBadge?: string
  buttonText?: string
  buttonLink?: string
}

export interface IedcVisionMissionItem {
  id?: string
  title: string
  description: string
  icon?: string | null
}

export interface IedcVisionMissionData {
  eyebrow?: string
  title: string
  items: IedcVisionMissionItem[]
}

export interface IedcObjectiveItem {
  id?: string
  title: string
  description: string
}

export interface IedcObjectivesData {
  eyebrow?: string
  title: string
  items: IedcObjectiveItem[]
}

export interface IedcActivityItem {
  id?: string
  badge?: string
  date?: string
  title: string
  description: string
  image?: string | StaticImageData | null
  imageAlt?: string
  href?: string
}

export interface IedcActivitiesData {
  eyebrow?: string
  title: string
  subtitle?: string
  viewAllLink?: {
    label: string
    href: string
  }
  items: IedcActivityItem[]
  events?: IedcActivityItem[]
  pinnedEvents?: (string | NewsAndEvent)[] | null
}

export interface IedcFacilityItem {
  id?: string
  title: string
  description?: string
  image: string | StaticImageData | null
  imageAlt?: string
  href?: string
}

export interface IedcFacilitiesData {
  eyebrow?: string
  title: string
  subtitle?: string
  items: IedcFacilityItem[]
}

export interface IedcBannerData {
  eyebrow?: string
  title: string
  description?: string
}

export interface IedcTeamMember {
  id?: string
  name: string
  role: string
  department?: string
  image?: string | StaticImageData | null
  imageAlt?: string
  linkedin?: string
}

export interface IedcTeamData {
  eyebrow?: string
  title: string
  subtitle?: string
  members: IedcTeamMember[]
}

export interface IedcGalleryItem {
  id?: string
  title?: string
  image?: string | StaticImageData | null
  imageAlt?: string
  badge?: string
}

export interface IedcGalleryData {
  eyebrow?: string
  title: string
  subtitle?: string
  images: IedcGalleryItem[]
}

export interface IedcSectionsVisibility {
  hero?: boolean
  overview?: boolean
  visionMission?: boolean
  objectives?: boolean
  activities?: boolean
  facilities?: boolean
  banner?: boolean
  team?: boolean
  gallery?: boolean
}

export interface IedcPageData {
  visibility?: IedcSectionsVisibility
  hero?: HeroData
  overview?: IedcOverviewData
  visionMission?: IedcVisionMissionData
  objectives?: IedcObjectivesData
  activities?: IedcActivitiesData
  facilities?: IedcFacilitiesData
  banner?: IedcBannerData
  team?: IedcTeamData
  gallery?: IedcGalleryData
}

