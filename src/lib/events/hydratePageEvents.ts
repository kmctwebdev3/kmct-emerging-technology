import type { PageRecord } from '@/lib/pages/types'
import type { ReusableEventItem } from '@/components/reusable/ReusableEventsSection'
import type { NewsAndEvent } from '@/payload-types'
import { getPublishedContent, getDraftContent } from '@/lib/payload/content'
import { logger } from '@/lib/logger'

/**
 * Robust date formatter for Event cards (e.g., "14 OCT 2026").
 */
export function formatEventDate(rawDate?: string | Date | null): string {
  if (!rawDate) return ''
  try {
    const d = typeof rawDate === 'string' ? new Date(rawDate) : rawDate
    if (isNaN(d.getTime())) return String(rawDate)
    const day = String(d.getDate()).padStart(2, '0')
    const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase()
    const year = d.getFullYear()
    return `${day} ${month} ${year}`
  } catch {
    return String(rawDate)
  }
}

export interface FormattedEventItem extends ReusableEventItem {
  id: string
  badge: string
  date: string
  title: string
  excerpt: string
  href: string
}

/**
 * Maps a raw NewsAndEvents Payload CMS document into standard ReusableEventItem.
 */
export function mapDocToReusableEvent(doc: any, idx = 0): FormattedEventItem {
  const categoryTitle =
    doc.category && typeof doc.category === 'object' && doc.category.title
      ? doc.category.title
      : typeof doc.category === 'string'
        ? doc.category
        : doc.type === 'event'
          ? 'EVENT'
          : 'NEWS'

  const coverImageUrl =
    doc.coverImage && typeof doc.coverImage === 'object' && doc.coverImage.url
      ? doc.coverImage.url
      : typeof doc.coverImage === 'string'
        ? doc.coverImage
        : null

  return {
    id: doc.id || `event-${idx}`,
    badge: String(categoryTitle).toUpperCase(),
    date: formatEventDate(doc.date),
    title: doc.title || 'Untitled Event',
    excerpt: doc.excerpt || '',
    description: doc.excerpt || doc.description || '',
    image: coverImageUrl,
    href: `/news-and-events/${doc.slug || doc.id}`,
  }
}

export const mapNewsEventDoc = mapDocToReusableEvent

export interface FetchEventsForPageOptions {
  draft?: boolean
  limit?: number
}

/**
 * Queries the central `news-and-events` collection for items linked to a target page
 * via either the new `targetPages` relationship array or legacy `department` field.
 */
export async function fetchEventsForPage(
  pageId: string,
  options?: FetchEventsForPageOptions,
): Promise<FormattedEventItem[]> {
  const fetcher = options?.draft ? getDraftContent : getPublishedContent

  try {
    const result = await fetcher({
      collection: 'news-and-events',
      where: {
        or: [
          { targetPages: { contains: pageId } },
          { department: { equals: pageId } },
        ],
      },
      sort: '-date',
      limit: options?.limit ?? 8,
      depth: 2,
    })

    if (!result?.docs || result.docs.length === 0) {
      return []
    }

    return result.docs.map(mapDocToReusableEvent)
  } catch (err) {
    logger.warn('[Events Hydration] Failed to query news-and-events for page', {
      pageId,
      error: (err as Error).message,
    })
    return []
  }
}

/**
 * Resolves manually pinned / curated events from a page document.
 * If pinned events are IDs, queries news-and-events preserving admin order.
 * If already populated documents, maps them directly.
 */
export async function resolvePinnedEvents(
  rawPinned?: (string | NewsAndEvent)[] | null | unknown,
  options?: FetchEventsForPageOptions,
): Promise<FormattedEventItem[]> {
  if (!Array.isArray(rawPinned) || rawPinned.length === 0) {
    return []
  }

  const fetcher = options?.draft ? getDraftContent : getPublishedContent

  // If items are already populated objects (depth > 0)
  const isPopulated = rawPinned.every(
    (item) => typeof item === 'object' && item !== null && (item.title || item.slug),
  )

  if (isPopulated) {
    return rawPinned.map((doc, idx) => mapDocToReusableEvent(doc, idx))
  }

  // Extract ID strings
  const ids: string[] = rawPinned
    .map((item) => {
      if (typeof item === 'string') return item
      if (typeof item === 'object' && item !== null) return String(item.id || item.value || '')
      return ''
    })
    .filter((id): id is string => id.length > 0)

  if (ids.length === 0) return []

  try {
    const result = await fetcher({
      collection: 'news-and-events',
      where: {
        id: { in: ids },
      },
      depth: 2,
      limit: ids.length,
    })

    if (!result?.docs || result.docs.length === 0) {
      return []
    }

    const docMap = new Map<string, any>(
      result.docs.map((d: any) => [String(d.id), d]),
    )

    const orderedDocs = ids
      .map((id) => docMap.get(id))
      .filter(Boolean)

    return orderedDocs.map((doc, idx) => mapDocToReusableEvent(doc, idx))
  } catch (err) {
    logger.warn('[Events Hydration] Failed to query pinned events', {
      ids,
      error: (err as Error).message,
    })
    return []
  }
}

/**
 * Strictly allowed page templates permitted to integrate and hydrate news/events.
 */
export const ALLOWED_EVENT_TEMPLATES = [
  'department',
  'alumni',
  'iic',
  'iedc',
  'placement',
  'nss',
] as const

export type AllowedEventTemplate = (typeof ALLOWED_EVENT_TEMPLATES)[number]

/**
 * Universal Page Hydrator for events (Hybrid Approach).
 * 1. Pinned events always come first, strictly preserving the admin's custom drag-and-drop order.
 * 2. If pinned events haven't filled all available card slots, remaining slots are auto-filled
 *    with the latest events tagged with this page in News & Events.
 * 3. Automatically deduplicates so a pinned event is never repeated.
 * 4. If neither exist, preserves developer defaults gracefully.
 */
export async function hydratePageEvents(
  page: PageRecord,
  options?: FetchEventsForPageOptions,
): Promise<PageRecord> {
  if (
    !page?.data ||
    !page?.template ||
    !ALLOWED_EVENT_TEMPLATES.includes(page.template as AllowedEventTemplate)
  ) {
    return page
  }

  const fetcher = options?.draft ? getDraftContent : getPublishedContent
  let pageId = page.id ? String(page.id) : null

  // If page came from static fallback, lookup its database ID by slug and urlNamespace
  if (!pageId && page.slug) {
    try {
      const whereClause: Record<string, any> = {
        slug: { equals: page.slug },
      }
      if (page.urlNamespace && page.urlNamespace !== 'none') {
        whereClause.urlNamespace = { equals: page.urlNamespace }
      } else {
        whereClause.or = [
          { urlNamespace: { equals: 'none' } },
          { urlNamespace: { exists: false } },
        ]
      }

      const dbPage = await fetcher({
        collection: 'pages',
        where: whereClause,
        limit: 1,
        depth: 0,
      })
      if (dbPage?.docs?.[0]?.id) {
        pageId = String(dbPage.docs[0].id)
      }
    } catch {
      // Lookup error fallback
    }
  }

  const limit = options?.limit ?? 9

  // 1. Resolve manually pinned / curated events first (maintains exact drag-and-drop order)
  const rawPinned =
    page.template === 'iedc'
      ? page.data?.activities?.pinnedEvents
      : page.data?.events?.pinnedEvents

  let pinnedEvents: FormattedEventItem[] = []
  if (Array.isArray(rawPinned) && rawPinned.length > 0) {
    pinnedEvents = await resolvePinnedEvents(rawPinned, options)
  }

  let resolvedEvents: FormattedEventItem[] = [...pinnedEvents]

  // 2. If pinned events haven't filled all slots, auto-fill remaining slots with latest tagged events
  if (resolvedEvents.length < limit && pageId) {
    const dynamicEvents = await fetchEventsForPage(pageId, {
      ...options,
      limit,
    })

    if (dynamicEvents && dynamicEvents.length > 0) {
      const pinnedIdSet = new Set(
        pinnedEvents.map((evt) => String(evt.id || '')).filter((id) => id.length > 0),
      )

      for (const dynamicEvt of dynamicEvents) {
        const id = String(dynamicEvt.id || '')
        // Deduplicate: avoid re-adding an event that was already pinned
        if (!pinnedIdSet.has(id)) {
          resolvedEvents.push(dynamicEvt)
          if (resolvedEvents.length >= limit) break
        }
      }
    }
  }

  if (resolvedEvents.length === 0) {
    return page
  }

  const updatedData: any = { ...page.data }

  switch (page.template) {
    case 'department':
      updatedData.events = {
        eyebrow: updatedData.events?.eyebrow || '-EVENTS & WORKSHOPS-',
        title: updatedData.events?.title || 'Department News & Events',
        ...(updatedData.events || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.events?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    case 'alumni':
      updatedData.events = {
        eyebrow: updatedData.events?.eyebrow || '-ALUMNI NETWORK-',
        title: updatedData.events?.title || 'Upcoming Alumni Events & Meets',
        ...(updatedData.events || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.events?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    case 'iedc':
      updatedData.activities = {
        eyebrow: updatedData.activities?.eyebrow || '-INNOVATION & VENTURES-',
        title: updatedData.activities?.title || 'Latest from IEDC',
        ...(updatedData.activities || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.activities?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    case 'iic':
      updatedData.events = {
        eyebrow: updatedData.events?.eyebrow || '-EVENTS & WORKSHOPS-',
        title: updatedData.events?.title || "What's Happening in IIC",
        ...(updatedData.events || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.events?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    case 'placement':
      updatedData.events = {
        eyebrow: updatedData.events?.eyebrow || '-RECRUITMENT & DRIVES-',
        title: updatedData.events?.title || 'Upcoming Placement Drives & Sessions',
        ...(updatedData.events || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.events?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    case 'nss':
      updatedData.events = {
        eyebrow: updatedData.events?.eyebrow || '-NEWS & EVENTS-',
        title: updatedData.events?.title || 'Latest from NSS',
        ...(updatedData.events || {}),
        items: resolvedEvents,
        events: resolvedEvents,
        viewAllLink: updatedData.events?.viewAllLink || {
          label: 'View all',
          href: '/news-and-events',
        },
      }
      break

    default:
      break
  }

  return {
    ...page,
    data: updatedData,
  }
}
