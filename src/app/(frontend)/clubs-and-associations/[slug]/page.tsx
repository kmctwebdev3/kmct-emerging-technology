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
import { DEFAULT_CLUBS } from '@/template/clubs-and-associations/defaults'
import ClubDetailsView from './ClubDetailsView'
import ClubDetailsClient from './ClubDetailsClient'

export const dynamic = 'force-dynamic'

interface ClubDetailsPageProps {
  params: Promise<{
    slug: string
  }>
}

async function getClubBySlug(slug: string, isDraft = false) {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'clubs-and-associations' as any,
      where: {
        slug: { equals: slug },
        ...(isDraft ? {} : { _status: { equals: 'published' } }),
      },
      depth: 2,
      limit: 1,
      draft: isDraft,
      overrideAccess: isDraft,
    })
    return result.docs[0] || null
  } catch (_error) {
    return null
  }
}

export async function generateStaticParams() {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'clubs-and-associations' as any,
      where: {
        _status: { equals: 'published' },
      },
      limit: 100,
    })
    const cmsSlugs = (result.docs || []).map((doc: any) => doc.slug)
    const defaultSlugs = DEFAULT_CLUBS.map((c) => c.slug)
    const allSlugs = Array.from(new Set([...cmsSlugs, ...defaultSlugs]))
    return allSlugs.map((slug) => ({ slug }))
  } catch (_error) {
    return DEFAULT_CLUBS.map((c) => ({ slug: c.slug }))
  }
}

export async function generateMetadata({ params }: ClubDetailsPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)
  let club: any = await getClubBySlug(resolvedParams.slug, authorized)

  if (!club) {
    club = DEFAULT_CLUBS.find((c) => c.slug === resolvedParams.slug) || null
  }

  if (!club) return {}

  const [settings, siteSEO] = await Promise.all([
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: `${club.title} | Clubs & Associations`,
      slug: club.slug,
      urlNamespace: 'none',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function ClubDetailsPage({ params }: ClubDetailsPageProps) {
  const resolvedParams = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)

  let club: any = await getClubBySlug(resolvedParams.slug, authorized)

  if (!club) {
    club = DEFAULT_CLUBS.find((c) => c.slug === resolvedParams.slug) || null
  }

  if (!club) {
    notFound()
  }

  const [settings, siteSEO] = await Promise.all([
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: `${club.title} | Clubs & Associations`,
      slug: club.slug,
      urlNamespace: 'none',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  const coverUrl =
    typeof club.coverImage === 'object' && club.coverImage?.url
      ? club.coverImage.url
      : typeof club.coverImage === 'string'
      ? club.coverImage
      : typeof club.cardImage === 'object' && club.cardImage?.url
      ? club.cardImage.url
      : typeof club.cardImage === 'string'
      ? club.cardImage
      : '/assets/about/about-hero.jpg'

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'StudentOrganization',
    name: club.title,
    description: club.shortDescription || club.overview?.tagline,
    url: `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/clubs-and-associations/${club.slug}`,
    image: coverUrl,
  }

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}
      <JsonLd data={jsonLdData} />

      {authorized ? (
        <ClubDetailsClient initialClub={club} />
      ) : (
        <ClubDetailsView club={club} />
      )}
    </>
  )
}
