import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload/getPayload'
import { TAGS } from '@/lib/cache/tags'
import type { Media } from '@/types/payload-types'

export interface SiteSEOData {
  defaultMetaTitle?: string
  defaultMetaDescription?: string
  canonicalOrigin?: string
  defaultSocialImage: Media | string | null
  defaultSocialTitle?: string
  defaultSocialDescription?: string
  allowIndexing: boolean
  noFollow: boolean
  noArchive: boolean
  noSnippet: boolean
  noImageIndex: boolean
  autoGenerateRobots: boolean
  customRobotsRules?: string
  sitemapEnabled: boolean
  googleVerification?: string
  bingVerification?: string
  enableOrganizationSchema: boolean
}

async function fetchSiteSEODirect(): Promise<SiteSEOData> {
  const payload = await getPayload()

  try {
    const globalDoc: any = await (payload.findGlobal as any)({
      slug: 'site-seo',
      depth: 2,
    })

    if (!globalDoc) {
      return getEmptySiteSEO()
    }

    return {
      defaultMetaTitle: globalDoc.defaultMetaTitle || undefined,
      defaultMetaDescription: globalDoc.defaultMetaDescription || undefined,
      canonicalOrigin: globalDoc.canonicalOrigin || undefined,
      defaultSocialImage: (globalDoc.defaultSocialImage as Media) || null,
      defaultSocialTitle: globalDoc.defaultSocialTitle || undefined,
      defaultSocialDescription: globalDoc.defaultSocialDescription || undefined,
      allowIndexing: typeof globalDoc.allowIndexing === 'boolean' ? globalDoc.allowIndexing : true,
      noFollow: Boolean(globalDoc.noFollow),
      noArchive: Boolean(globalDoc.noArchive),
      noSnippet: Boolean(globalDoc.noSnippet),
      noImageIndex: Boolean(globalDoc.noImageIndex),
      autoGenerateRobots: typeof globalDoc.autoGenerate === 'boolean' ? globalDoc.autoGenerate : true,
      sitemapEnabled: typeof globalDoc.enabled === 'boolean' ? globalDoc.enabled : true,
      googleVerification: globalDoc.googleVerification || undefined,
      bingVerification: globalDoc.bingVerification || undefined,
      enableOrganizationSchema: typeof globalDoc.enableOrganizationSchema === 'boolean' ? globalDoc.enableOrganizationSchema : true,
    }
  } catch (_error) {
    return getEmptySiteSEO()
  }
}

function getEmptySiteSEO(): SiteSEOData {
  return {
    defaultMetaTitle: undefined,
    defaultMetaDescription: 'A blank boilerplate built with Next.js and Payload CMS.',
    canonicalOrigin: undefined,
    defaultSocialImage: null,
    defaultSocialTitle: undefined,
    defaultSocialDescription: undefined,
    allowIndexing: true,
    noFollow: false,
    noArchive: false,
    noSnippet: false,
    noImageIndex: false,
    autoGenerateRobots: true,
    customRobotsRules: undefined,
    sitemapEnabled: true,
    googleVerification: undefined,
    bingVerification: undefined,
    enableOrganizationSchema: true,
  }
}

/**
 * Persistent cross-request caching wrapper for Site SEO data.
 */
async function fetchCachedSiteSEO(): Promise<SiteSEOData> {
  const cacheKey = ['global-site-seo']
  try {
    const cachedQuery = unstable_cache(
      async () => fetchSiteSEODirect(),
      cacheKey,
      {
        tags: [TAGS.seo],
      },
    )
    return await cachedQuery()
  } catch (_cacheError) {
    return fetchSiteSEODirect()
  }
}

/**
 * Server-side data provider for Site SEO Global.
 * Wrapped in React.cache() for request-level memoization across server components & generateMetadata.
 */
export const getSiteSEO = cache(async (): Promise<SiteSEOData> => {
  return fetchCachedSiteSEO()
})
