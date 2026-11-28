import type { StaticImageData } from 'next/image'

export interface AcademicProgramHeroData {
  title: string
  description: string
  backgroundImage?: string | StaticImageData | null
  imageAlt?: string
}

export interface AcademicProgramOverviewData {
  eyebrow?: string
  title: string
  paragraphs: string[]
  image?: string | StaticImageData | null
  imageAlt?: string
  badgeText?: string
  ctaText?: string
  ctaLink?: string
}

export interface LearningDimensionItem {
  id?: string
  number: string
  title: string
  description: string
  tags: string[]
  icon?: string
}

export interface KeyLearningDimensionsData {
  eyebrow?: string
  title: string
  description?: string
  dimensions: LearningDimensionItem[]
}

export interface OutcomeItem {
  id?: string
  number: string
  badge?: string
  title: string
  description: string
}

export interface ProgramOutcomesData {
  eyebrow?: string
  title: string
  highlightWord?: string
  description?: string
  pos: OutcomeItem[]
  psos: OutcomeItem[]
  peos: OutcomeItem[]
}

export interface CurriculumSchemeItem {
  id?: string
  regulationBadge: string
  title: string
  fileInfo: string
  downloadUrl: string
}

export interface ProgramCurriculumData {
  eyebrow?: string
  title: string
  description?: string
  schemes: CurriculumSchemeItem[]
}

export interface ProgramSyllabusData {
  eyebrow?: string
  title: string
  description?: string
  cardBadge?: string
  cardTitle: string
  cardDescription: string
  downloadButtonText?: string
  downloadUrl?: string
}

export interface RecruiterItem {
  id?: string
  name: string
  logo?: string | StaticImageData | null
}

export interface ProgramRecruitersData {
  title: string
  description?: string
  recruiters: RecruiterItem[]
}

export interface ProgramCTAData {
  title: string
  description: string
  buttonText: string
  buttonLink: string
}

export interface AcademicProgramSectionsVisibility {
  hero?: boolean
  overview?: boolean
  dimensions?: boolean
  outcomes?: boolean
  curriculum?: boolean
  syllabus?: boolean
  recruiters?: boolean
  cta?: boolean
}

export interface AcademicProgramPageData {
  hero: AcademicProgramHeroData
  overview: AcademicProgramOverviewData
  dimensions: KeyLearningDimensionsData
  outcomes: ProgramOutcomesData
  curriculum: ProgramCurriculumData
  syllabus: ProgramSyllabusData
  recruiters: ProgramRecruitersData
  cta: ProgramCTAData
  visibility?: AcademicProgramSectionsVisibility
}
