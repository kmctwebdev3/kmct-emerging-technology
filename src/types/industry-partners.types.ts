import type { Media } from '@/types/payload-types'

export interface PartnerGalleryItem {
  id?: string | null
  image: Media | string
}

export interface PartnerDocumentItem {
  id?: string | null
  title: string
  description?: string | null
  file: Media | string
}

export interface PartnerData {
  id?: string | null
  logo: Media | string
  name: string
  shortDescription: string
  overview: string
  gallery?: PartnerGalleryItem[] | null
  documents?: PartnerDocumentItem[] | null
}

export interface IndustryPartnersData {
  partners: PartnerData[]
}

export interface IndustryPartnersProps {
  data: IndustryPartnersData
  className?: string
}
