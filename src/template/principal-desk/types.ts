import type { StaticImageData } from 'next/image'

export interface PrincipalDeskHeroData {
  title: string
  description: string
  backgroundImage: string | StaticImageData | null
  imageAlt?: string
}

export interface PrincipalDeskMessageData {
  photo: string | StaticImageData | null
  photoAlt?: string
  eyebrow: string
  title: string
  byline: string
  paragraphs: string[]
  closingSalutation?: string
  name: string
  qualifications?: string
  badge?: string
}

export interface PrincipalDeskSectionsVisibility {
  hero?: boolean
  desk?: boolean
}

export interface PrincipalDeskPageData {
  hero: PrincipalDeskHeroData
  desk: PrincipalDeskMessageData
  visibility?: PrincipalDeskSectionsVisibility
}
