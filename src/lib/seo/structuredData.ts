import type { SiteSettingsData } from '@/lib/globals/types'

function resolveMediaUrl(media: unknown, origin?: string): string | null {
  if (!media) return null
  let rawUrl: string | null = null
  if (typeof media === 'string' && media.trim().length > 0) {
    rawUrl = media.trim()
  } else if (typeof media === 'object' && media !== null && 'url' in media) {
    const url = (media as { url?: string }).url
    if (typeof url === 'string' && url.trim().length > 0) {
      rawUrl = url.trim()
    }
  }

  if (!rawUrl) return null
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return rawUrl
  }

  if (origin) {
    const cleanOrigin = origin.replace(/\/+$/, '')
    const cleanPath = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`
    return `${cleanOrigin}${cleanPath}`
  }

  return rawUrl
}

export function generateStructuredData(
  siteSettings: SiteSettingsData | null | undefined,
  pageTitle?: string,
  canonicalUrl?: string,
  description?: string,
  enableOrganization: boolean = true,
  origin?: string,
): Record<string, any>[] {
  const schemas: Record<string, any>[] = []

  const siteName = siteSettings?.siteName || 'KIIC - KMCT Incubation Center'
  const logoUrl = resolveMediaUrl(siteSettings?.logo, origin || canonicalUrl)

  // 1. Organization Schema
  if (enableOrganization && siteSettings) {
    const sameAs: string[] = []
    if (siteSettings.socialProfiles) {
      Object.values(siteSettings.socialProfiles).forEach((url) => {
        if (url && typeof url === 'string' && url.trim().length > 0) {
          sameAs.push(url.trim())
        }
      })
    }

    const orgSchema: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteName,
      url: canonicalUrl || 'https://kiic.kmct.edu.in',
    }

    if (logoUrl) {
      orgSchema.logo = logoUrl
    }

    if (siteSettings.contact?.email) {
      orgSchema.email = siteSettings.contact.email
    }

    if (siteSettings.contact?.phone) {
      orgSchema.telephone = siteSettings.contact.phone
    }

    if (siteSettings.contact?.address) {
      orgSchema.address = {
        '@type': 'PostalAddress',
        streetAddress: siteSettings.contact.address,
      }
    }

    if (sameAs.length > 0) {
      orgSchema.sameAs = sameAs
    }

    schemas.push(orgSchema)
  }

  // 2. WebPage Schema
  if (pageTitle && canonicalUrl) {
    const webPageSchema: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageTitle,
      url: canonicalUrl,
    }

    if (description) {
      webPageSchema.description = description
    }

    schemas.push(webPageSchema)
  }

  return schemas
}

