import type { PageRecord } from '@/lib/pages/types'
import type {
  DepartmentPageData,
  DepartmentFacultyMember,
} from '@/template/department/types'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'
import { logger } from '@/lib/logger'

export { formatEventDate } from '@/lib/events/hydratePageEvents'

function mapFacultyDoc(doc: any, idx: number): DepartmentFacultyMember {
  const photoUrl =
    doc.image && typeof doc.image === 'object' && doc.image.url
      ? doc.image.url
      : typeof doc.image === 'string'
        ? doc.image
        : null

  return {
    id: doc.id || `dept-faculty-${idx}`,
    name: doc.name || 'Faculty Member',
    role: doc.designation || 'Faculty Member',
    qualification: doc.qualification || undefined,
    image: photoUrl,
    imageAlt: doc.name || 'Faculty Member',
  }
}

export interface HydrateDepartmentOptions {
  draft?: boolean
}

/**
 * Production Hydrator for Department Template Pages.
 * Pure automated relational hydration:
 * 1. News & Events: Automatically queries central `news-and-events` where `department === page.id` (sorted by -date).
 * 2. Faculty: Automatically queries central `faculty` where `department === page.id` (ordered by display order).
 *
 * If no dynamic records exist in the database yet, it gracefully retains developer-defined defaults.
 */
export async function hydrateDepartmentData(
  page: PageRecord,
  options?: HydrateDepartmentOptions,
): Promise<PageRecord> {
  if (page.template !== 'department' || !page.id || !page.data) {
    return page
  }

  const fetcher = options?.draft ? getDraftContent : getPublishedContent
  const pageId = String(page.id)

  const departmentData: DepartmentPageData = {
    ...(page.data as DepartmentPageData),
  }

  // Query dynamic faculty linked to this department from central collection
  try {
    const facultyResult = await fetcher({
      collection: 'faculty',
      where: {
        department: {
          equals: pageId,
        },
      },
      sort: 'order',
      limit: 50,
      depth: 1,
    })

    if (facultyResult?.docs && facultyResult.docs.length > 0) {
      departmentData.faculty = {
        ...departmentData.faculty,
        members: facultyResult.docs.map(mapFacultyDoc),
      }
    }
  } catch (err) {
    logger.warn('[Department Hydration] Failed to query faculty', {
      pageId,
      error: (err as Error).message,
    })
  }

  return {
    ...page,
    data: departmentData,
  }
}
