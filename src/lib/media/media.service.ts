import { PayloadRequest } from 'payload'
import type { Media } from '@/payload-types'
import { isMediaReferenced } from './media.references'
import { extractMediaIdsFromFields } from './media.schema'

export type ExtendedMedia = Media & {
  status?: 'active' | 'orphaned' | null
  orphanedAt?: string | null
}

/**
 * Evaluates whether a specific media ID should be marked as orphaned.
 */
export async function checkAndMarkMediaOrphan(req: PayloadRequest, mediaId: string) {
  try {
    const mediaDoc = (await req.payload.findByID({
      collection: 'media',
      id: mediaId,
      disableErrors: true,
      req, // Pass transaction context
    })) as ExtendedMedia | null
    
    if (!mediaDoc) return // Not a media ID (e.g. might be a Category ID)

    // 2. Check if it's referenced anywhere
    const isReferenced = await isMediaReferenced(req, mediaId)

    // 3. Mark as orphaned if not referenced
    if (!isReferenced && mediaDoc.status !== 'orphaned') {
      await req.payload.update({
        collection: 'media',
        id: mediaId,
        req, // Pass transaction context
        data: {
          status: 'orphaned',
          // orphanedAt is automatically set by the Media beforeValidate hook
        } as Partial<ExtendedMedia>,
      })
      console.log(`[Media Service] Marked Media ${mediaId} (${mediaDoc.filename}) as ORPHANED.`)
    }
  } catch (error: any) {
    // Ignore NotFound errors (since we extract all generic IDs, some won't be in Media collection)
    if (error.name !== 'NotFound' && error.status !== 404 && error.message !== 'Not Found') {
      console.error(`[Media Service] Error checking orphan status for ${mediaId}:`, error)
    }
  }
}

/**
 * Called in an afterDelete hook on content collections to scan the deleted document
 * for media IDs and process their orphan status.
 */
export async function handleContentDeleted(req: PayloadRequest, deletedDoc: any, fields: any[]) {
  if (!deletedDoc || !fields) return

  const mediaIds = extractMediaIdsFromFields(deletedDoc, fields)
  console.log(`[Media Service] Extracted ${mediaIds.length} precise media IDs from deleted document.`)

  for (const id of mediaIds) {
    await checkAndMarkMediaOrphan(req, id)
  }
}

/**
 * Called in an afterChange hook to compare previous and current documents,
 * identifying any media IDs that were removed during the edit.
 */
export async function handleContentChanged(req: PayloadRequest, doc: any, previousDoc: any, fields: any[]) {
  if (!doc || !fields) return

  // 1. Get media IDs from the old version (if it's an update, otherwise empty)
  const oldIds = previousDoc ? extractMediaIdsFromFields(previousDoc, fields) : []
  
  // 2. Get media IDs from the new version
  const newIdsArray = extractMediaIdsFromFields(doc, fields)
  const newIds = new Set(newIdsArray)

  // 3. Find IDs that existed in old but don't exist in new (dropped media)
  const droppedIds = oldIds.filter(id => !newIds.has(id))
  
  // 4. Find IDs that exist in new but didn't exist in old (added media)
  const addedIds = newIdsArray.filter(id => !oldIds.includes(id))

  // Process dropped media (potential orphans)
  if (droppedIds.length > 0) {
    console.log(`[Media Service] Checking ${droppedIds.length} dropped media IDs...`)
    for (const id of droppedIds) {
      await checkAndMarkMediaOrphan(req, id)
    }
  }

  // Process added media (restore from orphaned if needed)
  if (addedIds.length > 0) {
    console.log(`[Media Service] Checking ${addedIds.length} newly added media IDs...`)
    for (const id of addedIds) {
      try {
        const mediaDoc = (await req.payload.findByID({
          collection: 'media',
          id: id,
          disableErrors: true,
          depth: 0,
          req,
        })) as ExtendedMedia | null

        if (mediaDoc && mediaDoc.status === 'orphaned') {
          await req.payload.update({
            collection: 'media',
            id: id,
            req,
            data: {
              status: 'active',
              orphanedAt: null,
            } as Partial<ExtendedMedia>,
          })
          console.log(`[Media Service] RESTORED Media ${id} (${mediaDoc.filename}) to ACTIVE.`)
        }
      } catch (err: any) {
        if (err.name !== 'NotFound' && err.status !== 404 && err.message !== 'Not Found') {
          console.error(`[Media Service] Error restoring media ${id}:`, err)
        }
      }
    }
  }
}

/**
 * Generic Payload afterDelete hook that safely waits for orphan reconciliation.
 * Wrapped in try/catch so content deletion is never aborted by secondary media checks.
 */
export const createTrackDeletedMediaHook = (collectionSlug: string) => {
  return async ({ req, doc }: any) => {
    const fields = req.payload?.collections[collectionSlug]?.config?.fields

    if (req.payload && doc && fields) {
      try {
        // Awaited to prevent Lambda / serverless runtimes from freezing mid-execution
        await handleContentDeleted(req, doc, fields)
      } catch (err) {
        console.error(`[Media Service] Orphan detection failed on deleting ${collectionSlug}:`, err)
      }
    }
    return doc
  }
}

/**
 * Generic Payload afterChange hook that safely waits for media delta reconciliation.
 * Wrapped in try/catch so document saves are never aborted by secondary media checks.
 */
export const createTrackChangedMediaHook = (slug: string, type: 'collection' | 'global' = 'collection') => {
  return async ({ req, doc, previousDoc, operation }: any) => {
    const fields = type === 'collection' 
      ? req.payload?.collections[slug]?.config?.fields 
      : req.payload?.globals?.config?.find((g: any) => g.slug === slug)?.fields

    const actualFields = fields || req.collection?.config?.fields || req.global?.config?.fields

    // Process on both 'update' and 'create'. (Globals have undefined operation but act like updates)
    const isProcessable = operation === 'update' || operation === 'create' || operation === undefined
    
    if (isProcessable && req.payload && doc && actualFields) {
      try {
        // Awaited to prevent Lambda / serverless runtimes from freezing mid-execution
        await handleContentChanged(req, doc, previousDoc, actualFields)
      } catch (err) {
        console.error(`[Media Service] Changed-media orphan detection failed on ${slug}:`, err)
      }
    }
    return doc
  }
}
