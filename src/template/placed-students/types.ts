import type { StaticImageData } from 'next/image'

export interface PlacedStudentsHeroData {
  title: string
  description: string
  backgroundImage?: string | StaticImageData | null
  imageAlt?: string
}

export interface PlacedStudentsDirectorySettings {
  eyebrow?: string
  title?: string
  description?: string
  itemsPerPage: number
}

export interface PlacedStudentsSectionsVisibility {
  hero: boolean
}

export interface PlacedStudentsPageData {
  hero: PlacedStudentsHeroData
  directory: PlacedStudentsDirectorySettings
  visibility: PlacedStudentsSectionsVisibility
}
