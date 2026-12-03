import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload/getPayload'
import { resolveLink } from '@/lib/links/resolver'
import { TAGS } from '@/lib/cache/tags'
import { getSiteSettings } from './getSiteSettings'
import type {
  SiteHeaderData,
  HeaderNavigationItem,
  HeaderPrimaryCTA,
  HeaderUtilityLink,
  HeaderAccreditationBadge,
} from './types'
import type { RawLinkField } from '@/lib/links/types'

/**
 * Resolves a raw CMS navigation item (top-level or child) into a frontend-safe DTO.
 * Returns null when the label is empty or the link cannot be resolved to a usable href.
 */
function resolveNavItem(
  item: any,
): HeaderNavigationItem | null {
  const label = typeof item?.label === 'string' ? item.label.trim() : ''
  if (!label) return null

  const resolved = resolveLink(item?.link as RawLinkField | null)
  let href = resolved?.href || undefined
  if ((!href || href === '#') && label.toLowerCase() === 'principal desk') {
    href = '/principal-desk'
  }
  if ((!href || href === '#') && (label.toLowerCase() === 'admission' || label.toLowerCase() === 'admissions')) {
    href = '/admission'
  }
  if ((!href || href === '#') && label.toLowerCase() === 'home') {
    href = '/'
  }


  const children: HeaderNavigationItem[] = []
  if (Array.isArray(item?.children)) {
    for (const child of item.children) {
      const resolvedChild = resolveNavItem(child)
      if (resolvedChild) children.push(resolvedChild)
    }
  }

  return {
    label,
    ...(href ? { href, target: resolved?.target ?? '_self' } : {}),
    ...(children.length > 0 ? { children } : {}),
  }
}

const DEFAULT_ACCREDITATION: HeaderAccreditationBadge = {
  enabled: true,
  title: 'ISO 9001:2015',
  subtitle: 'Accredited',
}

function getEmptySiteHeader(): SiteHeaderData {
  return {
    navigation: [],
    utilityLinks: [],
    accreditationBadge: DEFAULT_ACCREDITATION,
  }
}

async function fetchSiteHeaderDirect(): Promise<SiteHeaderData> {
  const payload = await getPayload()

  try {
    const globalDoc: any = await (payload.findGlobal as any)({
      slug: 'site-header',
      depth: 2,
    })

    if (!globalDoc) return getEmptySiteHeader()

    // Resolve navigation items
    const navigation: HeaderNavigationItem[] = []
    if (Array.isArray(globalDoc.navigation)) {
      for (const item of globalDoc.navigation) {
        const resolved = resolveNavItem(item)
        if (resolved) navigation.push(resolved)
      }
    }

    // Resolve primary CTA.
    // The CTA is shown whenever a label is present. If the destination is not yet
    // configured (e.g. page relationship not set), the href falls back to '#' so
    // the button still appears and editors can see it needs a destination.
    let primaryCTA: HeaderPrimaryCTA | undefined
    const ctaLabel = typeof globalDoc.primaryCTA?.label === 'string'
      ? globalDoc.primaryCTA.label.trim()
      : ''
    if (ctaLabel) {
      const ctaResolved = resolveLink(globalDoc.primaryCTA?.link as RawLinkField | null)
      primaryCTA = {
        label: ctaLabel,
        href: ctaResolved?.href ?? '#',
        target: ctaResolved?.target ?? '_self',
      }
    }

    // Resolve Top Bar Utility Links (strictly CMS-driven, capped at max 5)
    const utilityLinks: HeaderUtilityLink[] = []
    if (Array.isArray(globalDoc.utilityLinks)) {
      for (const item of globalDoc.utilityLinks.slice(0, 5)) {
        const label = typeof item?.label === 'string' ? item.label.trim() : ''
        if (!label) continue
        const resolved = resolveLink(item?.link as RawLinkField | null)
        utilityLinks.push({
          label,
          href: resolved?.href || '#',
          target: resolved?.target ?? '_self',
        })
      }
    }

    // Resolve Accreditation Badge
    const accreditationBadge: HeaderAccreditationBadge = {
      enabled: typeof globalDoc.accreditationBadge?.enabled === 'boolean'
        ? globalDoc.accreditationBadge.enabled
        : DEFAULT_ACCREDITATION.enabled,
      title: typeof globalDoc.accreditationBadge?.title === 'string' && globalDoc.accreditationBadge.title.trim()
        ? globalDoc.accreditationBadge.title.trim()
        : DEFAULT_ACCREDITATION.title,
      subtitle: typeof globalDoc.accreditationBadge?.subtitle === 'string' && globalDoc.accreditationBadge.subtitle.trim()
        ? globalDoc.accreditationBadge.subtitle.trim()
        : DEFAULT_ACCREDITATION.subtitle,
    }

    const settings = await getSiteSettings()
    let logoUrl: string | null = null
    if (settings.logo) {
      if (typeof settings.logo === 'object' && settings.logo !== null && 'url' in settings.logo && settings.logo.url) {
        logoUrl = settings.logo.url
      } else if (typeof settings.logo === 'string') {
        logoUrl = settings.logo
      }
    }

    return {
      navigation,
      ...(primaryCTA ? { primaryCTA } : {}),
      utilityLinks,
      accreditationBadge,
      logo: logoUrl,
      siteName: settings.siteName,
    }
  } catch (_error) {
    return getEmptySiteHeader()
  }
}

async function fetchCachedSiteHeader(): Promise<SiteHeaderData> {
  if (process.env.NODE_ENV === 'development') {
    return fetchSiteHeaderDirect()
  }

  const cacheKey = ['global-site-header']
  try {
    const cachedQuery = unstable_cache(
      async () => fetchSiteHeaderDirect(),
      cacheKey,
      { tags: [TAGS.siteHeader, TAGS.navigation], revalidate: 60 },
    )
    return await cachedQuery()
  } catch (_cacheError) {
    return fetchSiteHeaderDirect()
  }
}

/**
 * Server-side data provider for the Global Site Header.
 * Returns a serializable HeaderDTO ready to pass to the SiteHeader Client Component.
 * Uses React request-level memoization + Next.js unstable_cache for cross-request caching.
 */
export const getSiteHeader = cache(async (): Promise<SiteHeaderData> => {
  return fetchCachedSiteHeader()
})

export type {
  SiteHeaderData,
  HeaderNavigationItem,
  HeaderPrimaryCTA,
  HeaderUtilityLink,
  HeaderAccreditationBadge,
} from './types'
