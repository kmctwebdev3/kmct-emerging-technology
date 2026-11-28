import type { Media, Page } from '@/types/payload-types'
import type { ResolvedLink } from '@/lib/links/types'

export interface PrimaryCTAData {
  enabled: boolean
  label: string
  link: ResolvedLink | null
}

export interface FloatingActionData {
  enabled: boolean
  label: string
  icon: string | null
  link: ResolvedLink | null
}

export interface SiteSettingsData {
  siteName: string
  logo: Media | string | null
  favicon: Media | string | null
  rootPage: Page | null
  contact: {
    email?: string
    phone?: string
    address?: string
    website?: string
    virtualTourUrl?: string
  }
  socialProfiles: {
    facebook?: string
    instagram?: string
    linkedin?: string
    twitter?: string
    youtube?: string
    whatsapp?: string
  }
  globalActions: {
    primaryCTA: PrimaryCTAData | null
    floatingActions: FloatingActionData[]
  }
}

/** Resolved navigation item for Header Client Component. */
export interface HeaderNavigationItem {
  label: string
  href?: string
  target?: '_blank' | '_self'
  children?: HeaderNavigationItem[]
}

/** Resolved primary CTA for Header Client Component. */
export interface HeaderPrimaryCTA {
  label: string
  href: string
  target: '_blank' | '_self'
}

/** Resolved utility link for top logo bar (max 5 items). */
export interface HeaderUtilityLink {
  label: string
  href: string
  target?: '_blank' | '_self'
}

/** Resolved accreditation badge for top logo bar. */
export interface HeaderAccreditationBadge {
  enabled: boolean
  title: string
  subtitle: string
}

/** Serializable DTO passed from Server Layout to Client SiteHeader Component. */
export interface SiteHeaderData {
  navigation: HeaderNavigationItem[]
  primaryCTA?: HeaderPrimaryCTA
  utilityLinks?: HeaderUtilityLink[]
  accreditationBadge?: HeaderAccreditationBadge
  logo?: string | null
  siteName?: string
}

export interface FooterLinkDTO {
  label: string
  href: string
  target?: '_blank' | '_self'
}

export interface FooterSectionDTO {
  title: string
  links: FooterLinkDTO[]
}

export interface ContactInfoDTO {
  address?: string
  email?: string
  phone?: string
}

export type SocialPlatform =
  | 'email'
  | 'phone'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'twitter'
  | 'youtube'
  | 'whatsapp'

export interface SocialLinkDTO {
  platform: SocialPlatform
  href: string
}

export interface FooterPrimaryCTA {
  enabled: boolean
  label: string
  href: string
  target?: '_blank' | '_self'
}

/** Serializable DTO passed from Server Layout to SiteFooter Component. */
export interface SiteFooterData {
  brandName: string
  logo?: string | null
  description?: string
  sections: FooterSectionDTO[]
  contactInfo: ContactInfoDTO
  socialLinks: SocialLinkDTO[]
  legalLinks: FooterLinkDTO[]
  copyrightText: string
  cta?: FooterPrimaryCTA
}

