import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { getAlbumBySlug, resolveAlbumSEO } from '@/lib/gallery/queries'
import { AlbumDetailView } from '@/components/sections/gallery/AlbumDetailView'

export const dynamic = 'force-dynamic'

interface AlbumDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: AlbumDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const [album, settings, siteSEO] = await Promise.all([
    getAlbumBySlug(slug),
    getSiteSettings(),
    getSiteSEO(),
  ])

  if (!album) {
    return {
      title: 'Album Not Found | KMCT College of Engineering',
    }
  }

  const resolvedSEO = resolveAlbumSEO(album, settings, siteSEO)
  return buildNextMetadata(resolvedSEO)
}

export default async function AlbumDetailPage({ params }: AlbumDetailPageProps) {
  const { slug } = await params
  const [album, settings, siteSEO] = await Promise.all([
    getAlbumBySlug(slug),
    getSiteSettings(),
    getSiteSEO(),
  ])

  if (!album) {
    notFound()
  }

  const resolvedSEO = resolveAlbumSEO(album, settings, siteSEO)

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />
      <AlbumDetailView album={album} />
    </>
  )
}
