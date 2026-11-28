import type { PageRecord } from '@/lib/pages/types'
import type { PlacementPageData, PlacedStudentCardItem } from '@/template/placement/types'
import { placementDefaults } from '@/template/placement/defaults'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'

export interface HydratePlacementOptions {
  draft?: boolean
}

function resolveMediaUrl(media: unknown): string | null {
  if (!media) return null
  if (typeof media === 'string' && media.trim().length > 0) return media.trim()
  if (typeof media === 'object' && media !== null) {
    const obj = media as Record<string, unknown>
    if (typeof obj.url === 'string' && obj.url.trim().length > 0) return obj.url.trim()
    if (typeof obj.filename === 'string' && obj.filename.trim().length > 0) {
      return `/api/media/file/${obj.filename.trim()}`
    }
  }
  return null
}

/**
 * Production Hydrator for Placement Hub Template Page.
 * Dynamically queries and hydrates featured placed students from the `placed-students` collection.
 * If no dynamic records exist in the database, falls back cleanly to the page's embedded defaults.
 */
export async function hydratePlacementData(
  page: PageRecord,
  options?: HydratePlacementOptions,
): Promise<PageRecord> {
  if (page.template !== 'placement' || !page.data) {
    return page
  }

  try {
    const fetcher = options?.draft ? getDraftContent : getPublishedContent

    const placementData: PlacementPageData = {
      ...(page.data as PlacementPageData),
    }

    const showcaseLimit =
      typeof placementData.placedStudents?.displayLimit === 'number' &&
      placementData.placedStudents.displayLimit > 0
        ? placementData.placedStudents.displayLimit
        : 8

    // Only auto-hydrate if page didn't manually pick specific students
    const rawPlacement = (page as any).placement || (page as any).templateOverrides?.placement
    const selectedStudentsRaw = rawPlacement?.placedStudents?.selectedStudents
    const hasManualSelected =
      Array.isArray(selectedStudentsRaw) && selectedStudentsRaw.length > 0

    if (!hasManualSelected) {
      // Query total placed students in collection
      const totalCountResult = await fetcher({
        collection: 'placed-students',
        limit: 1,
      })
      const totalDocs =
        typeof totalCountResult?.totalDocs === 'number' ? totalCountResult.totalDocs : 0

      const studentsResult = await fetcher({
        collection: 'placed-students',
        where: {
          isFeatured: {
            equals: true,
          },
        },
        sort: 'order',
        limit: showcaseLimit,
        depth: 1,
      })

      let docsToUse = studentsResult?.docs || []

      // If no docs explicitly marked featured, fallback to general placed students
      if (docsToUse.length === 0 && totalDocs > 0) {
        const fallbackResult = await fetcher({
          collection: 'placed-students',
          sort: 'order',
          limit: showcaseLimit,
          depth: 1,
        })
        docsToUse = fallbackResult?.docs || []
      }

      if (docsToUse.length > 0) {
        const dynamicStudents: PlacedStudentCardItem[] = docsToUse.map(
          (doc: any, idx: number) => ({
            id: doc.id || `placed-student-${idx}`,
            name: doc.name || 'Student Name',
            department: doc.department || '',
            company: doc.company || '',
            package: doc.package || '',
            batchYear: doc.batchYear || '',
            studentPhoto: resolveMediaUrl(doc.studentPhoto),
          }),
        )

        placementData.placedStudents = {
          ...placementData.placedStudents,
          students: dynamicStudents,
          showViewAll: totalDocs > showcaseLimit,
        }
      } else {
        const defaultStudents = placementDefaults.placedStudents.students
        placementData.placedStudents = {
          ...placementData.placedStudents,
          students: defaultStudents.slice(0, showcaseLimit),
          showViewAll: defaultStudents.length > showcaseLimit,
        }
      }
    } else {
      const selectedCount = selectedStudentsRaw.length
      placementData.placedStudents = {
        ...placementData.placedStudents,
        students: (placementData.placedStudents.students || []).slice(0, showcaseLimit),
        showViewAll: selectedCount > showcaseLimit,
      }
    }

    return {
      ...page,
      data: placementData,
    }
  } catch (error) {
    console.error('Failed to dynamically hydrate placed students for placement template:', error)
    return page
  }
}
