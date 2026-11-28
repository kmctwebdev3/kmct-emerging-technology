import type { Metadata } from 'next'
import { getPayload } from '@/lib/payload/getPayload'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { ClubsAndAssociationsTemplate } from '@/template/clubs-and-associations/ClubsAndAssociationsTemplate'
import { clubsAndAssociationsDefaults, DEFAULT_CLUBS } from '@/template/clubs-and-associations/defaults'
import type { ClubsAndAssociationsPageData } from '@/template/clubs-and-associations/types'
import { ClubsGrid } from '@/components/sections/clubs'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('clubs-and-associations'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace || 'none',
          seo: (page as any).seo,
        }
      : {
          title: 'Clubs & Associations',
          slug: 'clubs-and-associations',
          urlNamespace: 'none',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

async function getClubs() {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'clubs-and-associations' as any,
      where: {
        _status: { equals: 'published' },
      },
      sort: 'order',
      depth: 1,
      limit: 50,
    })
    return result.docs || []
  } catch (_error) {
    return []
  }
}

export default async function ClubsAndAssociationsPage() {
  const [page, settings, siteSEO, clubsDocs] = await Promise.all([
    getPageBySlug('clubs-and-associations'),
    getSiteSettings(),
    getSiteSEO(),
    getClubs(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace || 'none',
          seo: (page as any).seo,
        }
      : {
          title: 'Clubs & Associations',
          slug: 'clubs-and-associations',
          urlNamespace: 'none',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  // Map Payload docs to ClubCardProps, merging with DEFAULT_CLUBS so all authentic clubs are represented
  const mappedDbClubs = (clubsDocs || []).map((doc: any) => {
    const isPlaceholder =
      doc.slug === 'club-and-association-name' || doc.title === 'Club and Association name'
    return {
      title: isPlaceholder ? 'Arts Club' : doc.title,
      slug: isPlaceholder ? 'arts-club' : doc.slug,
      shortDescription:
        doc.shortDescription ||
        doc.overview?.tagline ||
        'Explore your creativity, express your talent and be a part of our vibrant arts and culture community.',
      cardImage: doc.cardImage || (isPlaceholder ? '/assets/clubs/arts-activity-2.jpg' : undefined),
      category: doc.category || (isPlaceholder ? 'cultural' : undefined),
      basePath: '/clubs-and-associations',
    }
  })

  // Ensure all 6 default clubs are always available in the grid
  const dbSlugs = new Set(mappedDbClubs.map((d: any) => d.slug))
  const remainingDefaults = DEFAULT_CLUBS.filter((c) => !dbSlugs.has(c.slug))
  const clubs = mappedDbClubs.length > 0 ? [...mappedDbClubs, ...remainingDefaults] : DEFAULT_CLUBS

  const templateData = (page?.data as ClubsAndAssociationsPageData) || clubsAndAssociationsDefaults

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page?.title || 'Clubs & Associations',
    description:
      templateData.intro?.description ||
      templateData.hero?.description ||
      'Explore vibrant student-led clubs, technical associations, and forums at KMCT College of Engineering.',
    url: `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/clubs-and-associations`,
  }

  const gridContent = <ClubsGrid clubs={clubs} />

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}
      <JsonLd data={jsonLdData} />

      {page ? (
        <PageRenderer page={page} siteSettings={settings}>
          {gridContent}
        </PageRenderer>
      ) : (
        <ClubsAndAssociationsTemplate data={clubsAndAssociationsDefaults}>
          {gridContent}
        </ClubsAndAssociationsTemplate>
      )}
    </>
  )
}
