import { Payload, Where } from 'payload'
import { isMediaReferenced } from './media.references'
import { ExtendedMedia } from './media.service'

export interface IdentificationOptions {
  gracePeriodHours?: number
  batchSize?: number
}

export interface IdentificationMetrics {
  candidatesEvaluated: number
  orphanedCount: number
  retainedCount: number
  rescuedCount: number
  hasMore: boolean
}

export interface CleanupOptions {
  daysThreshold?: number
  batchSize?: number
}

export interface CleanupMetrics {
  candidatesEvaluated: number
  deletedCount: number
  rescuedCount: number
  failedCount: number
  hasMore: boolean
}

/**
 * Sweeps the Media collection for orphaned files older than a certain threshold
 * and permanently deletes them to save storage space.
 * 
 * Implements deterministic batch chunking to guarantee execution well under
 * serverless runtime timeout limits (e.g. Vercel 60s / AWS Lambda).
 *
 * @param payload Payload CMS instance
 * @param daysThresholdOrOptions Number of days a file must be orphaned before deletion, or a CleanupOptions object
 * @param maybeBatchSize Optional batch limit if daysThreshold was passed as number (default: 50)
 */
export async function cleanupOrphanedMedia(
  payload: Payload,
  daysThresholdOrOptions: number | CleanupOptions = 7,
  maybeBatchSize: number = 50,
): Promise<CleanupMetrics> {
  const daysThreshold = typeof daysThresholdOrOptions === 'number'
    ? daysThresholdOrOptions
    : daysThresholdOrOptions.daysThreshold ?? 7
  const batchSize = typeof daysThresholdOrOptions === 'number'
    ? maybeBatchSize
    : daysThresholdOrOptions.batchSize ?? 50

  console.log(`[Media Cleanup] Starting sweep for orphaned media (older than ${daysThreshold} days, batchSize: ${batchSize})...`)

  const thresholdDate = new Date()
  thresholdDate.setDate(thresholdDate.getDate() - daysThreshold)

  const metrics: CleanupMetrics = {
    candidatesEvaluated: 0,
    deletedCount: 0,
    rescuedCount: 0,
    failedCount: 0,
    hasMore: false,
  }

  try {
    const orphanedMedia = await payload.find({
      collection: 'media',
      where: {
        and: [
          { status: { equals: 'orphaned' } },
          { orphanedAt: { less_than_equal: thresholdDate.toISOString() } },
        ],
      } as Where,
      limit: batchSize,
      pagination: true,
      sort: 'orphanedAt', // Prioritize media orphaned the longest
      depth: 0,
    })

    metrics.candidatesEvaluated = orphanedMedia.docs.length
    metrics.hasMore = orphanedMedia.hasNextPage || (orphanedMedia.totalDocs > orphanedMedia.docs.length)

    if (orphanedMedia.docs.length === 0) {
      console.log(`[Media Cleanup] No orphaned media ready for cleanup.`)
      return metrics
    }

    console.log(`[Media Cleanup] Found ${orphanedMedia.docs.length} candidate(s) for deletion (Total eligible in DB: ${orphanedMedia.totalDocs}).`)

    for (const media of orphanedMedia.docs) {
      // 1. Check references ONE MORE TIME as a critical safety net
      const isReferenced = await isMediaReferenced(payload, media.id)

      if (isReferenced) {
        console.warn(`[Media Cleanup] Safety net caught referenced media! Reverting ${media.id} (${media.filename}) to active.`)
        await payload.update({
          collection: 'media',
          id: media.id,
          data: {
            status: 'active',
            orphanedAt: null,
          } as Partial<ExtendedMedia>,
        })
        metrics.rescuedCount++
        continue
      }

      // 2. Permanently delete
      try {
        await payload.delete({
          collection: 'media',
          id: media.id,
        })
        metrics.deletedCount++
        console.log(`[Media Cleanup] Successfully deleted ${media.filename} (ID: ${media.id})`)
      } catch (err) {
        metrics.failedCount++
        console.error(`[Media Cleanup] Failed to delete media ${media.id}:`, err)
      }
    }

    console.log(`[Media Cleanup] Sweep complete. Evaluated: ${metrics.candidatesEvaluated}, Deleted: ${metrics.deletedCount}, Rescued: ${metrics.rescuedCount}, Failed: ${metrics.failedCount}, HasMore: ${metrics.hasMore}`)
  } catch (error) {
    console.error(`[Media Cleanup] Fatal error during cleanup sweep:`, error)
  }

  return metrics
}

/**
 * Scans active and orphaned media for reference consistency:
 * 1. Active media older than gracePeriod (24h): If not referenced, mark as 'orphaned'.
 * 2. Orphaned media: If referenced anywhere in the site, immediately rescue back to 'active'.
 *
 * Implements deterministic batch chunking to avoid serverless timeouts.
 */
export async function identifyOrphanedMedia(
  payload: Payload,
  options: IdentificationOptions = {},
): Promise<IdentificationMetrics> {
  const { gracePeriodHours = 24, batchSize = 50 } = options
  console.log(`[Media Identification] Starting sweep for unreferenced media (gracePeriod: ${gracePeriodHours}h, batchSize: ${batchSize})...`)

  const gracePeriodDate = new Date()
  gracePeriodDate.setHours(gracePeriodDate.getHours() - gracePeriodHours)

  const metrics: IdentificationMetrics = {
    candidatesEvaluated: 0,
    orphanedCount: 0,
    retainedCount: 0,
    rescuedCount: 0,
    hasMore: false,
  }

  try {
    // 1. Evaluate 'active' media pool
    const activeMedia = await payload.find({
      collection: 'media',
      where: {
        and: [
          { status: { equals: 'active' } },
          { createdAt: { less_than_equal: gracePeriodDate.toISOString() } },
        ],
      } as Where,
      limit: batchSize,
      pagination: true,
      sort: 'createdAt', // Oldest active uploads verified first
      depth: 0,
    })

    metrics.candidatesEvaluated = activeMedia.docs.length
    metrics.hasMore = activeMedia.hasNextPage || (activeMedia.totalDocs > activeMedia.docs.length)

      if (activeMedia.docs.length > 0) {
        console.log(`[Media Identification] Checking batch of ${activeMedia.docs.length} active media items (Total eligible in DB: ${activeMedia.totalDocs})...`)

        for (const media of activeMedia.docs) {
          const isReferenced = await isMediaReferenced(payload, media.id)

          if (!isReferenced) {
            console.log(`[Media Identification] Media ${media.id} (${media.filename}) is NOT referenced anywhere. Marking as orphaned.`)
            await payload.update({
              collection: 'media',
              id: media.id,
              data: {
                status: 'orphaned',
                orphanedAt: new Date().toISOString(),
              } as Partial<ExtendedMedia>,
            })
            metrics.orphanedCount++
          } else {
            metrics.retainedCount++
          }
        }
      }

      // 2. Self-healing reconciliation: check 'orphaned' pool for false orphans
      // If an image was marked 'orphaned' but is actually referenced on any live page/draft/version,
      // restore it immediately to 'active' without waiting 7 days.
      const orphanedMedia = await payload.find({
        collection: 'media',
        where: {
          status: { equals: 'orphaned' },
        },
        limit: batchSize,
        pagination: true,
        depth: 0,
      })

        if (orphanedMedia.docs.length > 0) {
          console.log(`[Media Identification] Auditing ${orphanedMedia.docs.length} orphaned media items for self-healing reconciliation...`)

            for (const media of orphanedMedia.docs) {
              const isReferenced = await isMediaReferenced(payload, media.id)

              if (isReferenced) {
                console.warn(`[Media Reconciliation] Self-healing: Found referenced media ${media.id} (${media.filename}) in 'orphaned' state! Restoring to ACTIVE.`)
                await payload.update({
                  collection: 'media',
                  id: media.id,
                  data: {
                    status: 'active',
                    orphanedAt: null,
                  } as Partial<ExtendedMedia>,
                })
                metrics.rescuedCount++
              }
            }
          }

          console.log(`[Media Identification] Sweep complete. Evaluated: ${metrics.candidatesEvaluated}, Marked Orphaned: ${metrics.orphanedCount}, Retained Active: ${metrics.retainedCount}, Rescued to Active: ${metrics.rescuedCount}, HasMore: ${metrics.hasMore}`)
        } catch (error) {
          console.error(`[Media Identification] Fatal error during identification sweep:`, error)
        }

        return metrics
      }
