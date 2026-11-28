import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { getCollectionCacheTag, getDocCacheTag, TAGS } from '../lib/cache/tags'
import { resolvePageUrl } from '../lib/routes/namespaces'
import { logger } from '../lib/logger'

/**
 * Safely trigger Next.js cache revalidation for tags without failing Payload operations.
 */
function safelyRevalidateTag(tag: string) {
  try {
    ; (revalidateTag as any)(tag)
  } catch (error) {
    // Gracefully ignore revalidation errors when executed outside Next.js request context (e.g. CLI scripts)
    logger.warn(`[Revalidation Warning] Unable to revalidate tag '${tag}'`, {
      event: 'revalidate_tag_warning',
      tag,
      errorMsg: (error as Error).message,
    })
  }
}

/**
 * Safely trigger Next.js cache revalidation for specific paths without failing Payload operations.
 */
function safelyRevalidatePath(path: string, type: 'page' | 'layout' = 'page') {
  try {
    revalidatePath(path, type)
  } catch (error) {
    // Gracefully ignore revalidation errors when executed outside Next.js request context (e.g. CLI scripts)
    logger.warn(`[Revalidation Warning] Unable to revalidate path '${path}'`, {
      event: 'revalidate_path_warning',
      path,
      errorMsg: (error as Error).message,
    })
  }
}

/**
 * Derives all frontend route paths affected by a change in a given collection document.
 */
function getRoutePathsForDoc(collectionSlug: string, doc: any): string[] {
  if (!doc) return []
  const paths: string[] = []

  switch (collectionSlug) {
    case 'pages': {
      const canonical = resolvePageUrl(doc)
      paths.push(canonical)
      if (canonical === '/' || doc.slug === 'home') {
        paths.push('/')
      }
      break
    }
    case 'posts': {
      paths.push('/blog')
      if (doc.slug) {
        paths.push(`/blog/${doc.slug}`)
      }
      break
    }
    case 'news-and-events': {
      paths.push('/news-and-events')
      if (doc.slug) {
        paths.push(`/news-and-events/${doc.slug}`)
      }
      break
    }
    case 'faculty': {
      paths.push('/academics/faculty')
      paths.push('/faculty')
      // If faculty member is linked to a department page, revalidate department route
      if (doc.department && typeof doc.department === 'object') {
        const deptPath = resolvePageUrl(doc.department)
        if (deptPath) paths.push(deptPath)
      }
      break
    }
    case 'clubs-and-associations': {
      paths.push('/clubs-and-associations')
      if (doc.slug) {
        paths.push(`/clubs-and-associations/${doc.slug}`)
      }
      break
    }
    case 'downloads': {
      paths.push('/downloads')
      break
    }
    case 'placed-students': {
      paths.push('/placement/students')
      break
    }
    case 'gallery': {
      paths.push('/gallery')
      if (doc.slug) {
        paths.push(`/gallery/${doc.slug}`)
      }
      break
    }
    default: {
      if (doc.slug) {
        paths.push(doc.slug === 'home' ? '/' : `/${doc.slug}`)
      }
      break
    }
  }

  return Array.from(new Set(paths))
}

/**
 * Payload Collection `afterChange` Hook.
 * Executes targeted Next.js cache invalidation whenever a document is published, updated, or unpublished.
 * Avoids blanket layout cache purges; only invalidates affected document tags and specific route paths.
 */
export const revalidateAfterChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  collection,
}) => {
  const collectionSlug = collection.slug

  // 1. Invalidate collection-level and document-level cache tags
  safelyRevalidateTag(getCollectionCacheTag(collectionSlug))
  const docSlug = doc.slug || doc.id
  if (docSlug) {
    safelyRevalidateTag(getDocCacheTag(collectionSlug, String(docSlug)))
  }

  // 2. Invalidate sitemap if collection affects public URL index
  if (['pages', 'posts', 'news-and-events'].includes(collectionSlug)) {
    safelyRevalidateTag(TAGS.sitemap)
  }

  // 3. Revalidate targeted frontend route paths
  const affectedPaths = getRoutePathsForDoc(collectionSlug, doc)
  for (const path of affectedPaths) {
    safelyRevalidatePath(path, 'page')
  }

  // 4. Handle slug change: Invalidate previous document tag & old route paths
  if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
    safelyRevalidateTag(getDocCacheTag(collectionSlug, String(previousDoc.slug)))
    const previousPaths = getRoutePathsForDoc(collectionSlug, previousDoc)
    for (const oldPath of previousPaths) {
      safelyRevalidatePath(oldPath, 'page')
    }
  }

  logger.info(`[Targeted Cache Revalidation] Revalidated tags & paths for '${collectionSlug}' (${affectedPaths.join(', ') || 'no-paths'})`)

  return doc
}

/**
 * Payload Collection `afterDelete` Hook.
 * Executes targeted Next.js cache invalidation when a published document is deleted.
 * Ensures the deleted route immediately returns `notFound()` on subsequent visitor requests.
 */
export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({
  doc,
  collection,
}) => {
  const collectionSlug = collection.slug

  // 1. Invalidate collection-level and document-level cache tags
  safelyRevalidateTag(getCollectionCacheTag(collectionSlug))
  const docSlug = doc.slug || doc.id
  if (docSlug) {
    safelyRevalidateTag(getDocCacheTag(collectionSlug, String(docSlug)))
  }

  // 2. Invalidate sitemap if collection affects public URL index
  if (['pages', 'posts', 'news-and-events'].includes(collectionSlug)) {
    safelyRevalidateTag(TAGS.sitemap)
  }

  // 3. Revalidate target paths to clear deleted content
  const affectedPaths = getRoutePathsForDoc(collectionSlug, doc)
  for (const path of affectedPaths) {
    safelyRevalidatePath(path, 'page')
  }

  logger.info(`[Targeted Cache Revalidation] Revalidated tags & paths after delete for '${collectionSlug}'`)

  return doc
}

/**
 * Payload Global `afterChange` Hook.
 * Executes targeted Next.js cache invalidation whenever a global document is updated.
 * Globals (SiteHeader, SiteFooter, SiteSettings) legitimately affect the entire layout.
 *
 * Usage in a GlobalConfig:
 *   hooks: { afterChange: [revalidateGlobalAfterChange(TAGS.siteHeader)] }
 */
export function revalidateGlobalAfterChange(tag: string): GlobalAfterChangeHook {
  return async ({ doc }) => {
    // Invalidate the global-specific cache tag
    safelyRevalidateTag(tag)

    // Invalidate the layout path so every page picks up the change immediately
    safelyRevalidatePath('/', 'layout')

      logger.info(`[Revalidation] Global tag '${tag}' and layout invalidated after change.`, {
        event: 'global_revalidate',
        tag,
      })

    return doc
    }
}
