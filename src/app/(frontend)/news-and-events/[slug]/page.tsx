import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from '@/lib/payload/getPayload'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { verifyPreviewAuthorization } from '@/lib/auth/preview'
import NewsEventDetailsView from './NewsEventDetailsView'
import NewsEventDetailsClient from './NewsEventDetailsClient'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

async function getNewsEventBySlug(slug: string, isDraft = false) {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'news-and-events',
      where: {
        slug: { equals: slug },
        ...(isDraft ? {} : { _status: { equals: 'published' } }),
      },
      limit: 9,
      depth: 2,
      draft: isDraft,
      overrideAccess: isDraft,
    })
    return result.docs[0] || null
  } catch (_error) {
    return null
  }
}

async function getUpcomingEvents(currentId: string) {
  try {
    const payload = await getPayload()

    // Try finding other events first
    const result = await payload.find({
      collection: 'news-and-events',
      where: {
        id: { not_equals: currentId },
        type: { equals: 'event' },
        _status: { equals: 'published' },
      },
      sort: 'date',
      limit: 3,
      depth: 1,
    })

    // If fewer than 3 events, backfill with recent news & events
    if (result.docs.length < 3) {
      const fallback = await payload.find({
        collection: 'news-and-events',
        where: {
          id: { not_equals: currentId },
          _status: { equals: 'published' },
        },
        sort: '-date',
        limit: 3,
        depth: 1,
      })
      return fallback.docs || []
    }

    return result.docs || []
  } catch (_error) {
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)
  const item = await getNewsEventBySlug(resolvedParams.slug, authorized)

  if (!item) return {}

  const [settings, siteSEO] = await Promise.all([
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: item.title,
      slug: item.slug,
      urlNamespace: 'news-and-events',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function NewsEventDetailsPage({ params }: PageProps) {
  const resolvedParams = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)

  const item = await getNewsEventBySlug(resolvedParams.slug, authorized)

  if (!item) {
    notFound()
  }

  const [settings, siteSEO, upcomingEvents] = await Promise.all([
    getSiteSettings(),
    getSiteSEO(),
    getUpcomingEvents(item.id),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: item.title,
      slug: item.slug,
      urlNamespace: 'news-and-events',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  const itemDoc = item as any
  const coverUrl =
    typeof item.coverImage === 'object' && item.coverImage?.url
      ? item.coverImage.url
      : typeof item.coverImage === 'string'
        ? item.coverImage
        : null

  const venueDisplay = item.location || 'College Auditorium'

  // Schema.org Event structured data for SEO rich results
  const eventStructuredData =
    item.type === 'event'
      ? {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: item.title,
        description: itemDoc.description || item.excerpt,
        startDate: item.date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: venueDisplay,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kozhikode',
            addressRegion: 'Kerala',
            addressCountry: 'IN',
          },
        },
        image: coverUrl ? [coverUrl] : undefined,
      }
      : null

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}
      {eventStructuredData && <JsonLd data={eventStructuredData} />}

      {authorized ? (
        <NewsEventDetailsClient
          initialItem={item}
          upcomingEvents={upcomingEvents}
        />
      ) : (
        <NewsEventDetailsView
          item={item}
          upcomingEvents={upcomingEvents}
        />
      )}
    </>
  )
}
