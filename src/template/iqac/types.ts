import type { StaticImageData } from 'next/image'

export interface IqacHeroData {
  title: string
  description?: string
  backgroundImage?: string | StaticImageData | null
  imageAlt?: string
}

export interface IqacCoordinatorData {
  eyebrow?: string
  title?: string
  name: string
  designation: string
  role?: string
  message: string
  image?: string | StaticImageData | null
  imageAlt?: string
}

export interface IqacStatItem {
  id?: string
  value: string
  label: string
}

export type IqacStatsData = IqacStatItem[]

export interface IqacAboutData {
  eyebrow?: string
  title: string
  paragraphs: string[]
  quote?: {
    text: string
    author?: string
    role?: string
  }
}

export interface IqacMemberItem {
  id?: string
  role: string
  name: string
  designation: string
  department?: string
}

export interface IqacCompositionData {
  eyebrow?: string
  title: string
  description?: string
  members: IqacMemberItem[]
}

export interface IqacAuditCardItem {
  id?: string
  title: string
  subtitle?: string
  frequency?: string
  description?: string
  points?: string[]
  hasHeaderBar?: boolean
}

export interface IqacAuditFrameworkData {
  eyebrow?: string
  title: string
  description?: string
  cards: IqacAuditCardItem[]
}

export interface IqacFrameworkItem {
  id?: string
  number: string
  title: string
  objective?: string
  scope?: string
  reviewFrequency?: string
  linkText?: string
  linkHref?: string
}

export interface IqacCoreFrameworkData {
  eyebrow?: string
  title: string
  description?: string
  items: IqacFrameworkItem[]
}

export interface IqacInitiativeItem {
  id?: string
  title: string
  description: string
  icon?: string
}

export interface IqacInitiativesData {
  eyebrow?: string
  title: string
  description?: string
  initiatives: IqacInitiativeItem[]
}

export interface IqacCtaData {
  eyebrow?: string
  title: string
  description?: string
  contactEmail?: string
  contactPhone?: string
  button?: {
    label: string
    href: string
  }
  secondaryButton?: {
    label: string
    href: string
  }
}

export interface IqacSectionsVisibility {
  hero?: boolean
  coordinator?: boolean
  stats?: boolean
  about?: boolean
  composition?: boolean
  auditFramework?: boolean
  coreFramework?: boolean
  initiatives?: boolean
  cta?: boolean
}

export interface IqacPageData {
  hero?: IqacHeroData
  coordinator?: IqacCoordinatorData
  stats?: IqacStatsData
  about?: IqacAboutData
  composition?: IqacCompositionData
  auditFramework?: IqacAuditFrameworkData
  coreFramework?: IqacCoreFrameworkData
  initiatives?: IqacInitiativesData
  cta?: IqacCtaData
  visibility?: IqacSectionsVisibility
}

