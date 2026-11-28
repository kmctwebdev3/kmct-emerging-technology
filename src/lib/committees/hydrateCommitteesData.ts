import type { PageRecord } from '@/lib/pages/types'
import type {
  CommitteesAndCellsPageData,
  CommitteeItem,
  CommitteeMember,
} from '@/template/committees-and-cells/types'
import { committeesAndCellsDefaults } from '@/template/committees-and-cells/defaults'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'
import { logger } from '@/lib/logger'

export interface HydrateCommitteesOptions {
  draft?: boolean
}

/**
 * Production Hydrator for Committees & Cells Template Pages.
 * Dynamically queries and hydrates all active committees from the dedicated `committees` collection.
 *
 * If no dynamic records exist yet in the database, gracefully falls back to the page's embedded defaults.
 */
export async function hydrateCommitteesData(
  page: PageRecord,
  options?: HydrateCommitteesOptions,
): Promise<PageRecord> {
  if (page.template !== 'committees-and-cells' || !page.data) {
    return page
  }

  try {
    const fetcher = options?.draft ? getDraftContent : getPublishedContent

    const result = await fetcher({
      collection: 'committees',
      sort: 'order',
      limit: 150,
      depth: 1,
    }).catch((err) => {
      logger.warn('[Committees Hydration] Failed to query committees collection', {
        error: (err as Error).message,
      })
      return { docs: [] }
    })

    const committeesData: CommitteesAndCellsPageData = {
      ...(page.data as CommitteesAndCellsPageData),
    }

    if (result?.docs && result.docs.length > 0) {
      const dynamicItems: CommitteeItem[] = result.docs.map((doc: any, idx: number) => {
        const rawMembers = Array.isArray(doc.members) ? doc.members : []
        const members: CommitteeMember[] = rawMembers.map((m: any, mIdx: number) => ({
          id: m?.id ? String(m.id) : `member-${doc.id || idx}-${mIdx}`,
          name: typeof m?.name === 'string' && m.name.trim() ? m.name.trim() : 'Member',
          designation:
            typeof m?.designation === 'string' && m.designation.trim()
              ? m.designation.trim()
              : 'Member',
        }))

        return {
          id: doc.id ? String(doc.id) : `committee-${idx}`,
          title: doc.title || 'Committee',
          category: doc.category || 'statutory',
          coordinatorLabel: doc.coordinatorLabel || 'COORDINATOR',
          coordinatorName: doc.coordinatorName || '',
          coordinatorDesignation: doc.coordinatorDesignation || '',
          modalEyebrow: doc.modalEyebrow || '• GOVERNANCE & LEADERSHIP',
          modalTitle: doc.modalTitle || 'Key Committee Members',
          modalDescription: doc.modalDescription || '',
          members,
        }
      })

      committeesData.committeesList = {
        ...committeesData.committeesList,
        items: dynamicItems,
      }
    } else if (
      !committeesData.committeesList?.items ||
      committeesData.committeesList.items.length === 0
    ) {
      // Fallback to rich default committees if DB collection is unpopulated
      committeesData.committeesList = {
        ...committeesData.committeesList,
        items: committeesAndCellsDefaults.committeesList.items,
      }
    }

    return {
      ...page,
      data: committeesData,
    }
  } catch (error) {
    logger.error('[Committees Hydration] Unexpected error hydrating committees data', {
      error: (error as Error).message,
    })
    return page
  }
}
