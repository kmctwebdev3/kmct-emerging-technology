import type { StaticImageData } from 'next/image'
import type { ReusableEventsData } from '@/components/reusable/ReusableEventsSection'

export interface PlacementHeroData {
  title: string
  description: string
  backgroundImage?: string | StaticImageData | null
  imageAlt?: string
}

export interface PlacementOverviewData {
  eyebrow: string
  title: string
  description: string
  image?: string | StaticImageData | null
  imageAlt?: string
  button?: {
    label: string
    href: string
  }
  buttonText?: string
  buttonLink?: string
}

export interface PlacementServiceItem {
  id?: string
  stepNumber?: string
  title: string
  description: string
  icon?: string
}

export interface PlacementServicesData {
  eyebrow?: string
  title: string
  subtitle?: string
  items: PlacementServiceItem[]
}

export interface PlacementHighlightItem {
  id?: string
  stepNumber: string
  title: string
  description: string
  value?: string
  label?: string
}

export interface PlacementHighlightsData {
  eyebrow?: string
  title: string
  subtitle?: string
  items: PlacementHighlightItem[]
}

export interface PlacementProcessStep {
  stepNumber: string
  title: string
  description?: string
}

export interface PlacementProcessData {
  eyebrow?: string
  title: string
  subtitle?: string
  steps: PlacementProcessStep[]
}

export interface PlacedStudentCardItem {
  id?: string
  name: string
  role?: string
  department: string
  company: string
  package: string
  batchYear: string
  studentPhoto: string | StaticImageData | null
}

export interface PlacedStudentsSectionData {
  eyebrow: string
  title: string
  subtitle?: string
  showViewAll?: boolean
  viewAllText?: string
  viewAllHref?: string
  viewAllPage?: unknown
  displayLimit?: number
  students: PlacedStudentCardItem[]
}

export interface PlacementRecruiterItem {
  name: string
  category?: string
  logo?: string | null
}

export interface PlacementRecruitersData {
  eyebrow?: string
  title: string
  subtitle?: string
  recruiters: PlacementRecruiterItem[]
}

export interface PlacementTeamMember {
  id?: string
  name: string
  role: string
  department?: string
  email?: string
  image: string | StaticImageData | null
}

export interface PlacementTeamData {
  eyebrow?: string
  title: string
  description: string
  members: PlacementTeamMember[]
}

export interface PlacementCTAData {
  title: string
  description: string
  buttonText: string
  buttonLink: string
}

export interface PlacementSectionsVisibility {
  hero?: boolean
  overview?: boolean
  services?: boolean
  highlights?: boolean
  process?: boolean
  placedStudents?: boolean
  recruiters?: boolean
  events?: boolean
  team?: boolean
  cta?: boolean
}

export interface PlacementPageData {
  hero: PlacementHeroData
  overview: PlacementOverviewData
  services: PlacementServicesData
  highlights: PlacementHighlightsData
  process: PlacementProcessData
  placedStudents: PlacedStudentsSectionData
  recruiters: PlacementRecruitersData
  events?: ReusableEventsData
  team: PlacementTeamData
  cta: PlacementCTAData
  visibility: PlacementSectionsVisibility
}
