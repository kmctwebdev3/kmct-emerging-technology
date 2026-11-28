export interface FacultyHeroData {
  title: string
  description: string
  backgroundImage?: string | null
  imageAlt?: string
}

export interface FacultySectionsVisibility {
  hero: boolean
}

export interface FacultyPageData {
  hero: FacultyHeroData
  visibility: FacultySectionsVisibility
}
