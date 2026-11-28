import type { SiteSettingsData } from '@/lib/globals/types'
import type { SiteSEOData } from '@/lib/globals/getSiteSEO'
import type { Media } from '@/types/payload-types'

export interface PageSEOInput {
  metaTitle?: string | null
  metaDescription?: string | null
  socialSharing?: {
    image?: Media | string | null
    title?: string | null
    description?: string | null
  } | null
  searchVisibility?: {
    indexing?: 'inherit' | 'index' | 'noindex' | null
  } | null
  advanced?: {
    canonicalOverride?: string | null
  } | null
}

export interface ResolveSEOOptions {
  page?: {
    title?: string
    slug?: string
    urlNamespace?: string | null
    seo?: PageSEOInput | null
  } | null
  siteSEO?: SiteSEOData | null
  siteSettings?: SiteSettingsData | null
  isRootPage?: boolean
  isProduction?: boolean
}

export interface ResolvedSEO {
  title: string
  description?: string
  canonicalUrl: string
  openGraph: {
    title: string
    description?: string
    url: string
    siteName: string
    images: Array<{ url: string; alt?: string }>
    type: 'website' | 'article'
  }
  twitter: {
    card: 'summary_large_image' | 'summary'
    title: string
    description?: string
    images: string[]
  }
  robots: {
    index: boolean
    follow: boolean
    noarchive?: boolean
    nosnippet?: boolean
    noimageindex?: boolean
  }
  verification?: {
    google?: string
    bing?: string
  }
  jsonLd?: Record<string, any>[]
}
