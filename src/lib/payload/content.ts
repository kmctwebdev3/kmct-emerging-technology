import { unstable_cache } from 'next/cache'
import { getPayload } from './getPayload'
import type { Where } from 'payload'
import { getCollectionCacheTag, getDocCacheTag } from '../cache/tags'

export interface GetPublishedContentOptions {
  collection: string
  where?: Where
  limit?: number
  sort?: string
  depth?: number
}

export interface GetDraftContentOptions {
  collection: string
  where?: Where
  limit?: number
  sort?: string
  depth?: number
}

/**
 * Direct database query function for published content.
 * Strictly filters database queries to return ONLY published documents (_status === 'published').
 */
async function fetchPublishedContentDirect(options: GetPublishedContentOptions) {
  const payload = await getPayload()

  const publishedWhere: Where = {
    and: [
      {
        _status: {
          equals: 'published',
        },
      },
      ...(options.where ? [options.where] : []),
    ],
  }

  return payload.find({
    collection: options.collection as any,
    where: publishedWhere,
    limit: options.limit ?? 10,
    sort: options.sort,
    depth: options.depth ?? 1,
    draft: false,
    overrideAccess: false,
  })
}

/**
 * Server-side data-access helper for Public Website content.
 * Wraps database queries with Next.js native `unstable_cache` for high performance.
 * Draft documents are automatically excluded server-side before response generation.
 * Public responses are cached and tagged for targeted revalidation on CMS publish events.
 */
export async function getPublishedContent(options: GetPublishedContentOptions) {
  const collectionTag = getCollectionCacheTag(options.collection)
  const tags: string[] = [collectionTag]

  // Add document tag if querying by specific slug or ID
  const slugEquals = (options.where as any)?.slug?.equals
  if (typeof slugEquals === 'string' && slugEquals) {
    tags.push(getDocCacheTag(options.collection, slugEquals))
  }

  const idEquals = (options.where as any)?.id?.equals
  if (typeof idEquals === 'string' && idEquals) {
    tags.push(getDocCacheTag(options.collection, idEquals))
  }

  const cacheKey = [
    'published-content',
    options.collection,
    JSON.stringify(options.where || {}),
    String(options.limit ?? 10),
    String(options.sort ?? ''),
    String(options.depth ?? 1),
  ]

  if (process.env.NODE_ENV === 'development') {
    return fetchPublishedContentDirect(options)
  }

  try {
    const cachedQuery = unstable_cache(
      async () => fetchPublishedContentDirect(options),
      cacheKey,
      {
        tags,
      },
    )
    const result = await cachedQuery()
    if (!result?.docs?.length) {
      return fetchPublishedContentDirect(options)
    }
    return result
  } catch (_cacheError) {
    // Fallback to direct fetch if unstable_cache is not supported in current execution context
    return fetchPublishedContentDirect(options)
  }
}

/**
 * Server-side data-access helper for Editorial / Live Preview workflows.
 * Fetches draft version data (draft: true) for authorized Admin/Editor users.
 * STRICT SECURITY BOUNDARY: Never uses Next.js public cache (`unstable_cache`).
 * Direct database access ensures draft content is never cached publicly.
 */
export async function getDraftContent(options: GetDraftContentOptions) {
  const payload = await getPayload()

  return payload.find({
    collection: options.collection as any,
    where: options.where,
    limit: options.limit ?? 10,
    sort: options.sort,
    depth: options.depth ?? 1,
    draft: true,
    overrideAccess: true,
  })
}

