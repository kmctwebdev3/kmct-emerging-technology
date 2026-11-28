import type { StaticImageData } from 'next/image'

export interface AdmissionHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt?: string
}

export interface AdmissionOverviewData {
  eyebrow: string
  title: string
  description: string
  image: string | StaticImageData | null
  imageAlt?: string
  buttonText?: string
  buttonLink?: string
}

export interface AdmissionProcessStep {
  step: string
  title: string
  description: string
}

export interface AdmissionProcessData {
  eyebrow: string
  title: string
  steps: AdmissionProcessStep[]
}

export interface SeatMatrixFeeRow {
  category: string | number
  cbseMark: string
  stateMark: string
  keamRank: string
  tuitionFee: string
  tuitionFeeBoth: string
  specialFee: string
  otherFee: string
}

export interface SeatMatrixProgram {
  id: string
  name: string
  code?: string
  duration?: string
  totalIntake: number
  annualFee?: string
  totalProgramFee?: string
  programDetailsLink?: string
  meritSeats?: number
  managementSeats?: number
  nriSeats?: number
  meritFee?: string
  managementFee?: string
  nriFee?: string
  specialFee?: string
  eligibility?: string
  feeRows?: SeatMatrixFeeRow[]
}

export interface AdmissionSeatMatrixData {
  eyebrow: string
  title: string
  academicYear?: string
  cardBadge?: string
  subBadge?: string
  footnote?: string
  programs: SeatMatrixProgram[]
  downloadBrochureText?: string
  downloadBrochureLink?: string
}


export interface EligibilityCriterion {
  number: string
  title: string
  description: string
  iconType?: 'qualification' | 'marks' | 'subjects' | 'entrance'
}

export interface EligibilityCourseGroup {
  courseName: string // e.g. "B.Tech", "M.Tech", "Diploma"
  criteria: EligibilityCriterion[]
}

export interface EligibilityLevelGroup {
  level: string // e.g. "UG", "PG", "Diploma"
  courses?: EligibilityCourseGroup[]
  criteria?: EligibilityCriterion[] // Backwards compatibility fallback
}

export interface AdmissionEligibilityData {
  eyebrow: string
  title: string
  levels: EligibilityLevelGroup[]
}

export interface AdmissionFAQItem {
  question: string
  answer: string
}

export interface AdmissionFAQData {
  eyebrow: string
  title: string
  subtitle?: string
  items: AdmissionFAQItem[]
}

export interface AdmissionCTAData {
  title: string
  description: string
  buttonText: string
  buttonLink: string
}

export interface AdmissionSectionsVisibility {
  hero?: boolean
  overview?: boolean
  process?: boolean
  seatMatrix?: boolean
  eligibility?: boolean
  faqs?: boolean
  cta?: boolean
}

export interface AdmissionPageData {
  hero: AdmissionHeroData
  overview: AdmissionOverviewData
  process: AdmissionProcessData
  seatMatrix: AdmissionSeatMatrixData
  eligibility: AdmissionEligibilityData
  faqs: AdmissionFAQData
  cta: AdmissionCTAData
  visibility?: AdmissionSectionsVisibility
}
