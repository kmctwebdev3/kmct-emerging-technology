import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload/getPayload'
import { resolveLink } from '@/lib/links/resolver'
import { TAGS } from '@/lib/cache/tags'
import type { SiteSettingsData, PrimaryCTAData, FloatingActionData } from './types'
import type { Page, Media } from '@/types/payload-types'

async function fetchSiteSettingsDirect(): Promise<SiteSettingsData> {
  const payload = await getPayload()

  try {
    const globalDoc: any = await (payload.findGlobal as any)({
      slug: 'site-settings',
      depth: 2,
    })

    if (!globalDoc) {
      return getEmptySiteSettings()
    }

    // Resolve Root Page relationship
    let resolvedRootPage: Page | null = null
    if (globalDoc.rootPage && typeof globalDoc.rootPage === 'object') {
      const pageObj = globalDoc.rootPage as Page
      // Public website boundary: only return root page if it is published (or has no draft status)
      if (!pageObj._status || pageObj._status === 'published') {
        resolvedRootPage = pageObj
      }
    }

    // Resolve Primary CTA
    let primaryCTA: PrimaryCTAData | null = null
    if (globalDoc.globalActions?.primaryCTA?.enabled) {
      const pCta = globalDoc.globalActions.primaryCTA
      primaryCTA = {
        enabled: true,
        label: pCta.label || 'Apply Now',
        link: resolveLink(pCta.link),
      }
    }

    // Resolve Floating Actions
    const floatingActions: FloatingActionData[] = []
    if (Array.isArray(globalDoc.globalActions?.floatingActions)) {
      for (const item of globalDoc.globalActions.floatingActions) {
        if (item && item.enabled) {
          floatingActions.push({
            enabled: true,
            label: item.label || '',
            icon: item.icon || null,
            link: resolveLink(item.link),
          })
        }
      }
    }

    return {
      siteName: globalDoc.siteName || 'My Website',
      logo: (globalDoc.logo as Media) || null,
      favicon: (globalDoc.favicon as Media) || null,
      rootPage: resolvedRootPage,
      contact: {
        email: globalDoc.contact?.email || undefined,
        phone: globalDoc.contact?.phone || undefined,
        address: globalDoc.contact?.address || undefined,
        website: globalDoc.contact?.website || undefined,
        virtualTourUrl: globalDoc.contact?.virtualTourUrl || undefined,
      },
      socialProfiles: {
        whatsapp: globalDoc.socialProfiles?.whatsapp || undefined,
        facebook: globalDoc.socialProfiles?.facebook || undefined,
        instagram: globalDoc.socialProfiles?.instagram || undefined,
        linkedin: globalDoc.socialProfiles?.linkedin || undefined,
        twitter: globalDoc.socialProfiles?.twitter || undefined,
        youtube: globalDoc.socialProfiles?.youtube || undefined,
      },
      globalActions: {
        primaryCTA,
        floatingActions,
      },
    }
  } catch (_error) {
    return getEmptySiteSettings()
  }
}

function getEmptySiteSettings(): SiteSettingsData {
  return {
    siteName: 'My Website',
    logo: null,
    favicon: null,
    rootPage: null,
    contact: {},
    socialProfiles: {},
    globalActions: {
      primaryCTA: null,
      floatingActions: [],
    },
  }
}

async function fetchCachedSiteSettings(): Promise<SiteSettingsData> {
  const cacheKey = ['global-site-settings']

  try {
    const cachedQuery = unstable_cache(
      async () => fetchSiteSettingsDirect(),
      cacheKey,
      {
        tags: [TAGS.siteSettings],
      },
    )
    return await cachedQuery()
  } catch (_cacheError) {
    return fetchSiteSettingsDirect()
  }
}

/**
 * Server-side data provider for Site Settings.
 * Retrives and normalizes site settings from Payload CMS with Next.js & React caching.
 */
export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  return fetchCachedSiteSettings()
})


/**
 * Convenience helper to resolve the active website root Page document via getSiteSettings.
 */
export async function getRootPage(): Promise<Page | null> {
  const settings = await getSiteSettings()
  return settings.rootPage
}

export type { SiteSettingsData, PrimaryCTAData, FloatingActionData } from './types'
