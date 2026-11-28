import type { StaticImageData } from 'next/image'

export interface GrievanceHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt?: string
}

export interface GrievanceOverviewData {
  eyebrow: string
  title: string
  paragraphs: string[]
  image: string | StaticImageData | null
  imageAlt?: string
}

export interface GrievanceProcessStep {
  number: number
  title: string
  description: string
}

export interface GrievanceCellOption {
  id: string
  label: string
}

export interface GrievanceFormData {
  cardTitle: string
  cardSubtitle: string
  contactEmail?: string
  steps: GrievanceProcessStep[]
  departments: string[]
  courses: string[]
  cells: GrievanceCellOption[]
  submitButtonText?: string
}

export interface GrievanceSectionsVisibility {
  hero?: boolean
  overview?: boolean
  form?: boolean
}

export interface GrievancePageData {
  hero: GrievanceHeroData
  overview: GrievanceOverviewData
  form: GrievanceFormData
  visibility?: GrievanceSectionsVisibility
}
