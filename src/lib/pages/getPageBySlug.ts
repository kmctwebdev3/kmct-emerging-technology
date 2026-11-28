import { cache } from 'react'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'
import { resolvePageData } from './resolvePage'
import type { PageRecord } from './types'
import { parsePathSegments } from '@/lib/routes/namespaces'
import { hydrateDepartmentData } from '@/lib/departments/hydrateDepartmentData'
import { hydrateGrievanceData } from '@/lib/grievance/hydrateGrievanceData'
import { hydratePlacementData } from '@/lib/placement/hydratePlacementData'
import { hydrateCommitteesData } from '@/lib/committees/hydrateCommitteesData'
import { hydratePageEvents, ALLOWED_EVENT_TEMPLATES } from '@/lib/events/hydratePageEvents'
import { pageFixtures } from '@/scripts/fixtures/pages'
import { templates, type TemplateKey } from '@/template/registry'

export interface GetPageOptions {
  draft?: boolean
}

async function fetchPageBySlugDirect(
  pathInput: string,
  options?: GetPageOptions,
): Promise<PageRecord | null> {
  const { urlNamespace, slug } = parsePathSegments(pathInput)
  if (!slug) return null

  try {
    const fetcher = options?.draft ? getDraftContent : getPublishedContent

    const whereClause: any = {
      slug: {
        equals: slug,
      },
    }

    if (urlNamespace) {
      whereClause.urlNamespace = {
        equals: urlNamespace,
      }
    } else {
      whereClause.or = [
        { urlNamespace: { equals: 'none' } },
        { urlNamespace: { exists: false } },
      ]
    }

    const result = await fetcher({
      collection: 'pages',
      where: whereClause,
      limit: 1,
      depth: 2,
    })

    if (result.docs && result.docs.length > 0) {
      let page = resolvePageData(result.docs[0])
      if (page.template === 'department') {
        page = await hydrateDepartmentData(page, options)
      }
      if (page.template === 'grievance') {
        return await hydrateGrievanceData(page, options)
      }
      if (page.template === 'placement') {
        page = await hydratePlacementData(page, options)
      }
      if (page.template === 'committees-and-cells') {
        return await hydrateCommitteesData(page, options)
      }
      if (page.template && (ALLOWED_EVENT_TEMPLATES as readonly string[]).includes(page.template)) {
        return await hydratePageEvents(page, options)
      }
      return page
    }
  } catch (_error) {
    // Database error or empty
  }

  // Graceful fallback to developer-defined fixtures/templates when not found in database
  const fallbackFixture =
    pageFixtures.find(
      (f) =>
        f.slug === slug &&
        (urlNamespace
          ? f.urlNamespace === urlNamespace
          : !f.urlNamespace || f.urlNamespace === 'none'),
    ) ||
    (templates[slug as TemplateKey]
      ? {
          title: `${slug.toUpperCase()} - KMCT College of Engineering`,
          slug,
          template: slug as TemplateKey,
          urlNamespace: urlNamespace || undefined,
        }
      : null)

  if (fallbackFixture) {
    let page = resolvePageData({
      id: `fallback-${fallbackFixture.slug}`,
      title: fallbackFixture.title,
      slug: fallbackFixture.slug,
      template: fallbackFixture.template,
      urlNamespace: fallbackFixture.urlNamespace || null,
    })
    if (page.template === 'department') {
      page = await hydrateDepartmentData(page, options)
    }
    if (page.template === 'grievance') {
      return await hydrateGrievanceData(page, options)
    }
    if (page.template === 'placement') {
      page = await hydratePlacementData(page, options)
    }
    if (page.template === 'committees-and-cells') {
      return await hydrateCommitteesData(page, options)
    }
    if (page.template && (ALLOWED_EVENT_TEMPLATES as readonly string[]).includes(page.template)) {
      return await hydratePageEvents(page, options)
    }
    return page
  }

  return null
}

/**
 * Server-side data provider that retrieves a page record by slug.
 * Wrapped in React.cache() for request-level memoization across generateMetadata and Page rendering.
 */
export const getPageBySlug = cache(
  async (slug: string, options?: GetPageOptions): Promise<PageRecord | null> => {
    return fetchPageBySlugDirect(slug, options)
  },
)

export type { PageRecord, PageMeta } from './types'
export { resolvePageData } from './resolvePage'
