import { PayloadRequest, Payload } from 'payload'
import { getMediaPaths, extractMediaIdsFromFields } from './media.schema'

/**
 * Precisely checks if a Media ID is referenced anywhere in the CMS by 
 * evaluating exactly which fields are allowed to hold media, and querying 
 * the database ONLY on those specific paths.
 */
export async function isMediaReferenced(reqOrPayload: PayloadRequest | Payload, mediaId: string): Promise<boolean> {
  const payload = 'payload' in reqOrPayload ? reqOrPayload.payload : reqOrPayload
  const req = 'payload' in reqOrPayload ? reqOrPayload : undefined
  const collections = payload.config.collections
  
  // 1. Check all standard collections
  for (const collection of collections) {
    if (collection.slug === 'media') continue // Skip self
    
    // Dynamically find all fields in this collection that can store a Media relation
    const paths = getMediaPaths(collection.fields)
    if (paths.length === 0) continue // Skip querying entirely if no media fields exist (Massive optimization)
    
    const orQuery = paths.map(p => ({ [p]: { equals: mediaId } }))
    
    try {
      // A. Check live documents AND latest drafts
      const result = await payload.find({
        collection: collection.slug,
        where: { or: orQuery },
        limit: 1, // We only need 1 match to know it's referenced (O(1))
        pagination: false,
        depth: 0,
        req, 
        draft: true, // CRITICAL: Ensure we search drafts, not just published docs
      })

      if (result.docs.length > 0) {
        return true
      }

      // B. Check Historical Versions (Snapshots)
      // If we don't check versions, restoring an old version would result in broken images!
      // This guarantees an image lives exactly as long as its historical snapshot lives.
      if (collection.versions) {
        const versionOrQuery = paths.map(p => ({ [`version.${p}`]: { equals: mediaId } }))
        try {
          const versionResult = await payload.findVersions({
            collection: collection.slug as any,
            where: { or: versionOrQuery },
            limit: 1,
            pagination: false,
            depth: 0,
            req,
          })
          if (versionResult.docs.length > 0) {
            return true
          }
        } catch (versionError) {
          console.warn(`[Media References] Error checking versions in ${collection.slug}:`, versionError)
        }
      }
    } catch (error) {
      console.warn(`[Media References] Error checking references in collection ${collection.slug}:`, error)
    }
  }

  // 2. Check all globals
  const globals = payload.config.globals
  for (const global of globals) {
    const paths = getMediaPaths(global.fields)
    if (paths.length === 0) continue
    
    try {
      // Globals don't support `where` clauses, so we fetch the single global doc
      const doc = await payload.findGlobal({
        slug: global.slug,
        depth: 0,
        req, // Pass transaction context
      })

      if (doc) {
        // Extract strictly from media fields
        const ids = extractMediaIdsFromFields(doc, global.fields)
        if (ids.includes(mediaId)) {
          return true
        }
      }
    } catch (error) {
       console.warn(`[Media References] Error checking references in global ${global.slug}:`, error)
    }
  }

  return false
}
