import type { MetadataRoute } from 'next'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'

/**
 * Public Robots.txt Generator
 * Consumes Site SEO Global configuration to generate dynamic crawler directives.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  let siteSEO: Awaited<ReturnType<typeof getSiteSEO>> | null = null

  try {
    const timeoutPromise = new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), 1500),
    )
    siteSEO = await Promise.race([getSiteSEO(), timeoutPromise])
  } catch (_e) {
    siteSEO = null
  }

  const effectiveSEO = siteSEO || {
    allowIndexing: true,
    noFollow: false,
    noArchive: false,
    noSnippet: false,
    noImageIndex: false,
    autoGenerateRobots: true,
    sitemapEnabled: true,
    enableOrganizationSchema: true,
    defaultSocialImage: null,
    canonicalOrigin: undefined,
  }

  let baseUrl =
    effectiveSEO.canonicalOrigin ||
    process.env.NEXT_PUBLIC_SERVER_URL ||
    'http://localhost:3000'
  baseUrl = baseUrl.replace(/\/+$/, '')

  const disallowList: string[] = ['/admin/', '/preview/', '/api/']

  if (!effectiveSEO.allowIndexing) {
    disallowList.push('/')
  }

  return {
    rules: {
      userAgent: '*',
      allow: effectiveSEO.allowIndexing ? '/' : undefined,
      disallow: effectiveSEO.allowIndexing ? disallowList : ['/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}


