import type { StaticImageData } from 'next/image'
import type { NewsAndEvent } from '@/payload-types'

export interface DepartmentHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt: string
  cta?: {
    label: string
    href: string
  }
}

export interface DepartmentOverviewButton {
  label: string
  href: string
}

export interface DepartmentOverviewData {
  eyebrow: string
  title: string
  alignment?: 'left' | 'center'
  description?: string
  paragraphs?: string[]
  image: string | StaticImageData | null
  imageAlt: string
  imageBadge?: string
  cta?: DepartmentOverviewButton
  button?: DepartmentOverviewButton
}

export interface DepartmentHodData {
  eyebrow: string
  quote: string
  message?: string
  messages?: string[]
  name: string
  role: string
  image: string | StaticImageData | null
  imageAlt: string
}

export interface DepartmentCourseItem {
  id?: string
  badge: string
  title: string
  duration: string
  seats?: string
  description?: string
  image: string | StaticImageData | null
  href: string
}

export interface DepartmentCoursesData {
  eyebrow: string
  title: string
  subtitle: string
  courses: DepartmentCourseItem[]
}

export interface DepartmentFacultyMember {
  id?: string
  name: string
  role: string
  qualification?: string
  image: string | StaticImageData | null
  imageAlt?: string
}

export interface DepartmentFacultyData {
  eyebrow: string
  title: string
  subtitle?: string
  members: DepartmentFacultyMember[]
}

export interface DepartmentEventItem {
  id?: string
  badge?: string
  date?: string
  title: string
  excerpt?: string
  image?: string | StaticImageData | null
  href?: string
}

export interface DepartmentEventsData {
  eyebrow: string
  title: string
  viewAllLink?: {
    label: string
    href: string
  }
  events: DepartmentEventItem[]
  items?: DepartmentEventItem[]
  pinnedEvents?: (string | NewsAndEvent)[] | null
}

export interface DepartmentSectionsVisibility {
  hero?: boolean
  overview?: boolean
  hod?: boolean
  courses?: boolean
  faculty?: boolean
  events?: boolean
}

export interface DepartmentPageData {
  hero: DepartmentHeroData
  overview: DepartmentOverviewData
  hod: DepartmentHodData
  courses: DepartmentCoursesData
  faculty: DepartmentFacultyData
  events: DepartmentEventsData
  visibility?: DepartmentSectionsVisibility
}
