import type { PageRecord } from '@/lib/pages/types'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'

export interface HydrateGrievanceOptions {
  draft?: boolean
}

/**
 * Hydrates the Grievance template page dynamically with published departments
 * from the CMS `pages` collection (where template === 'department').
 */
export async function hydrateGrievanceData(
  page: PageRecord,
  options?: HydrateGrievanceOptions,
): Promise<PageRecord> {
  if (page.template !== 'grievance' || !page.data) {
    return page
  }

  try {
    const fetcher = options?.draft ? getDraftContent : getPublishedContent

    const deptsResult = await fetcher({
      collection: 'pages',
      where: {
        template: { equals: 'department' },
        _status: { equals: 'published' },
      },
      sort: 'title',
      limit: 100,
      depth: 0,
    })

    if (deptsResult.docs && deptsResult.docs.length > 0) {
      const dynamicDepartments = deptsResult.docs
        .map((doc: any) => doc.title)
        .filter((title: unknown): title is string => typeof title === 'string' && title.trim().length > 0)

      if (dynamicDepartments.length > 0) {
        return {
          ...page,
          data: {
            ...page.data,
            form: {
              ...(page.data as any).form,
              departments: dynamicDepartments,
            },
          },
        }
      }
    }
  } catch (error) {
    console.error('Failed to dynamically hydrate departments for grievance:', error)
  }

  return page
}
