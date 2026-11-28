import type { HeroData } from '@/types/hero.types'

export interface GoverningBodyMember {
  id: string
  image: string | null
  imageAlt: string
  name: string
  role: string
}

export interface GoverningBodyMembersData {
  heading: string
  description: string
  members: GoverningBodyMember[]
}

export interface GoverningBodyPageData {
  hero: HeroData & { enabled?: boolean }
  members: GoverningBodyMembersData
  visibility: {
    hero: boolean
    members: boolean
  }
}
