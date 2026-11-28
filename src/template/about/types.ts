import type { StaticImageData } from 'next/image'

export interface AboutHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt: string
}

export interface AboutIntroButton {
  label: string
  href: string
}

export interface AboutIntroductionData {
  eyebrow: string
  title: string
  alignment?: 'left' | 'center'
  description: string
  button?: AboutIntroButton
  image: string | StaticImageData | null
  imageAlt: string
}

export interface AboutStatItem {
  id?: string
  value: string
  label: string
}

export type AboutStatsData = AboutStatItem[]

export interface VisionMissionItem {
  id?: string
  title: string
  description: string
  icon?: string | null
}

export interface VisionMissionHeaderData {
  eyebrow?: string
  title?: string
}

export type VisionMissionData = VisionMissionItem[]

export interface LeadershipMember {
  id?: string
  name: string
  role: string
  title?: string
  messages: string[]
  image: string | StaticImageData | null
}

export interface LeadershipData {
  eyebrow?: string
  title?: string
  alignment?: 'left' | 'center'
  members: LeadershipMember[]
}

export interface OrganogramData {
  eyebrow?: string
  title: string
  file?: string | null
  button: {
    label: string
    href: string
  }
}

export interface AboutSectionsVisibility {
  hero?: boolean
  aboutIntroduction?: boolean
  stats?: boolean
  visionMission?: boolean
  leadership?: boolean
  organogram?: boolean
}

export interface AboutPageData {
  hero: AboutHeroData
  aboutIntroduction: AboutIntroductionData
  stats?: AboutStatsData
  visionMissionHeader?: VisionMissionHeaderData
  visionMission: VisionMissionData
  leadership: LeadershipData
  organogram?: OrganogramData
  visibility?: AboutSectionsVisibility
}
