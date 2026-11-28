import type { ResolveSEOOptions, ResolvedSEO } from './types'
import { generateStructuredData } from './structuredData'
import { resolvePageUrl } from '@/lib/routes/namespaces'

function resolveMediaUrl(media: unknown, origin: string): { url: string; alt?: string } | null {
  if (!media) return null
  let rawUrl: string | null = null
  let alt: string | undefined = undefined

  if (typeof media === 'string' && media.trim().length > 0) {
    rawUrl = media.trim()
  } else if (typeof media === 'object' && media !== null) {
    const obj = media as { url?: string; alt?: string }
    if (typeof obj.url === 'string' && obj.url.trim().length > 0) {
      rawUrl = obj.url.trim()
      if (typeof obj.alt === 'string' && obj.alt.trim().length > 0) {
        alt = obj.alt.trim()
      }
    }
  }

  if (!rawUrl) return null

  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return { url: rawUrl, alt }
  }

  const cleanOrigin = origin.replace(/\/+$/, '')
  const cleanPath = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`
  return { url: `${cleanOrigin}${cleanPath}`, alt }
}

function isValidHttpUrl(str: unknown): boolean {
  if (!str || typeof str !== 'string') return false
  try {
    const url = new URL(str)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch (_e) {
    return false
  }
}

function getNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

/**
 * Pure, database-free SEO resolution algorithm.
 * Accepts resolved Page, Site SEO, and Site Settings data objects and returns
 * a clean, normalized ResolvedSEO DTO.
 */
export function resolvePageSEO(options: ResolveSEOOptions): ResolvedSEO {
  const { page, siteSEO, siteSettings, isRootPage = false } = options

  // 1. Canonical Origin Resolution Hierarchy:
  // siteSEO.canonicalOrigin (if valid absolute HTTP/HTTPS) -> NEXT_PUBLIC_SERVER_URL -> localhost fallback (dev only)
  let origin = 'http://localhost:3000'
  if (siteSEO?.canonicalOrigin && isValidHttpUrl(siteSEO.canonicalOrigin)) {
    origin = siteSEO.canonicalOrigin.trim()
  } else if (process.env.NEXT_PUBLIC_SERVER_URL && isValidHttpUrl(process.env.NEXT_PUBLIC_SERVER_URL)) {
    origin = process.env.NEXT_PUBLIC_SERVER_URL.trim()
  }
  // Strip trailing slash from origin
  origin = origin.replace(/\/+$/, '')

  // 2. Canonical URL Resolution
  let canonicalUrl = ''
  if (page?.seo?.advanced?.canonicalOverride && isValidHttpUrl(page.seo.advanced.canonicalOverride)) {
    canonicalUrl = page.seo.advanced.canonicalOverride.trim()
  } else {
    const pageObj = page as any
    const path = isRootPage ? '/' : resolvePageUrl({ urlNamespace: pageObj?.urlNamespace, slug: pageObj?.slug })
    canonicalUrl = path === '/' ? `${origin}/` : `${origin}${path}`
  }

  // 3. Site Name Resolution
  const siteName = siteSettings?.siteName || 'KIIC - KMCT Incubation Center'

  // 4. Meta Title Resolution & Formatting
  const rawTitle =
    page?.seo?.metaTitle?.trim() ||
    page?.title?.trim() ||
    siteSEO?.defaultMetaTitle?.trim() ||
    siteName

  let title = rawTitle
  if (rawTitle !== siteName && !rawTitle.toLowerCase().includes(siteName.toLowerCase())) {
    title = `${rawTitle} | ${siteName}`
  }

  // 5. Meta Description Resolution
  const description =
    getNonEmptyString(page?.seo?.metaDescription) ||
    getNonEmptyString(siteSEO?.defaultMetaDescription) ||
    'KMCT Innovation & Incubation Centre (KIIC) - Fostering Healthcare, Technology and Deep-Tech Startups'

  // 6. Social Sharing Image Resolution (OG & Twitter) - Always resolved to absolute URLs
  const pageSocialImage = resolveMediaUrl(page?.seo?.socialSharing?.image, origin)
  const globalSocialImage = resolveMediaUrl(siteSEO?.defaultSocialImage, origin)
  const siteLogoImage = resolveMediaUrl(siteSettings?.logo, origin)

  const resolvedSocialAsset = pageSocialImage || globalSocialImage || siteLogoImage
  const openGraphImages = resolvedSocialAsset
    ? [{ url: resolvedSocialAsset.url, alt: resolvedSocialAsset.alt || title }]
    : []

  // 7. Social Titles & Descriptions
  const ogTitle =
    page?.seo?.socialSharing?.title?.trim() ||
    siteSEO?.defaultSocialTitle?.trim() ||
    rawTitle

  const ogDescription =
    page?.seo?.socialSharing?.description?.trim() ||
    siteSEO?.defaultSocialDescription?.trim() ||
    description

  // 8. Robots & Search Visibility Hierarchy
  const isProduction =
    options.isProduction ??
    (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_SITE_ENV !== 'staging')

  let index = true
  let follow = true

  if (!isProduction) {
    // Environment safety: force noindex, nofollow for non-production deployments
    index = false
    follow = false
  } else {
    // Production environment checks
    const globalAllow = siteSEO?.allowIndexing ?? true
    const pageDirective = page?.seo?.searchVisibility?.indexing || 'inherit'

    if (!globalAllow) {
      index = false
      follow = false
    } else if (pageDirective === 'noindex') {
      index = false
      follow = !(siteSEO?.noFollow ?? false)
    } else {
      index = true
      follow = !(siteSEO?.noFollow ?? false)
    }
  }

  const robots = {
    index,
    follow,
    noarchive: siteSEO?.noArchive ? true : undefined,
    nosnippet: siteSEO?.noSnippet ? true : undefined,
    noimageindex: siteSEO?.noImageIndex ? true : undefined,
  }

  // 9. Verification Tokens
  const verification = {
    google: siteSEO?.googleVerification || undefined,
    bing: siteSEO?.bingVerification || undefined,
  }

  // 10. Structured Data
  const jsonLd = generateStructuredData(
    siteSettings,
    title,
    canonicalUrl,
    description,
    siteSEO?.enableOrganizationSchema ?? true,
    origin,
  )

  return {
    title,
    description,
    canonicalUrl,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName,
      images: openGraphImages,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: openGraphImages.map((img) => img.url),
    },
    robots,
    verification: verification.google || verification.bing ? verification : undefined,
    jsonLd,
  }
}

