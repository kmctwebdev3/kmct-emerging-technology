import { getPayload } from '@/lib/payload/getPayload'
import { resolvePageSEO } from '@/lib/seo/resolver'
import type { NormalizedAlbumDetail, AlbumCardItem } from './types'
import type { GalleryItem } from '@/components/sections/gallery/GalleryGrid'
import type { SiteSettingsData } from '@/lib/globals/types'
import type { SiteSEOData } from '@/lib/globals/getSiteSEO'

export function resolveMediaUrl(media: any): string | null {
  if (!media) return null
  if (typeof media === 'string') return media
  if (typeof media === 'object') {
    if (typeof media.url === 'string' && media.url) return media.url
    if (typeof media.src === 'string' && media.src) return media.src
    if (typeof media.filename === 'string' && media.filename) {
      return `/api/media/file/${media.filename}`
    }
  }
  return null
}

/**
 * Fetch a single gallery album by slug (with ID fallback for legacy documents).
 * Normalizes all photo assets, cover images, and metadata.
 */
export async function getAlbumBySlug(slug: string): Promise<NormalizedAlbumDetail | null> {
  const payload = await getPayload()

  // First query by slug
  let result = await payload.find({
    collection: 'gallery' as any,
    where: {
      slug: { equals: slug },
      _status: { equals: 'published' },
    },
    limit: 1,
    depth: 2,
  })

  // If not found by slug, fallback to querying by ID for legacy support
  if (!result.docs || result.docs.length === 0) {
    try {
      result = await payload.find({
        collection: 'gallery' as any,
        where: {
          id: { equals: slug },
          _status: { equals: 'published' },
        },
        limit: 1,
        depth: 2,
      })
    } catch {
      // Invalid ObjectId format, ignore
    }
  }

  const albumDoc = result.docs?.[0]
  if (!albumDoc) return null

  // Aggregate all photos for this album
  const rawImages: any[] = []
  if (Array.isArray(albumDoc.images) && albumDoc.images.length > 0) {
    rawImages.push(...albumDoc.images)
  }

  // Include coverImage or legacy image if not already in the array
  const cover = albumDoc.coverImage || albumDoc.image
  if (cover && !rawImages.some((img) => img?.id && img.id === cover?.id)) {
    rawImages.unshift(cover)
  }

  const photos: GalleryItem[] = rawImages.map((img: any, idx: number) => ({
    id: img?.id || `album-photo-${idx}`,
    title: img?.title || img?.alt || albumDoc.title,
    description: img?.caption || undefined,
    image: img,
  }))

  const categoryTitle =
    albumDoc.category && typeof albumDoc.category === 'object' ? albumDoc.category.title : null

  return {
    id: albumDoc.id,
    title: albumDoc.title,
    slug: albumDoc.slug || albumDoc.id,
    categoryTitle,
    coverUrl: resolveMediaUrl(cover),
    photos,
  }
}

/**
 * Fetch all published albums, optionally filtered by category slug.
 */
export async function getGalleryAlbums(options?: {
  categorySlug?: string
}): Promise<AlbumCardItem[]> {
  const payload = await getPayload()

  const whereClause: any = {
    _status: { equals: 'published' },
  }

  if (options?.categorySlug) {
    // Resolve category ID from slug
    const catResult = await payload.find({
      collection: 'categories' as any,
      where: {
        slug: { equals: options.categorySlug },
        contentTypes: { contains: 'gallery' },
      },
      limit: 1,
    })

    if (catResult.docs?.[0]) {
      whereClause.category = { equals: catResult.docs[0].id }
    }
  }

  const result = await payload.find({
    collection: 'gallery' as any,
    where: whereClause,
    sort: '-createdAt',
    limit: 100,
    depth: 1,
  })

  return (result.docs || []).map((doc: any, idx: number) => {
    const cover =
      doc.coverImage ||
      doc.image ||
      (Array.isArray(doc.images) && doc.images.length > 0 ? doc.images[0] : null)

    const photoCount = Array.isArray(doc.images)
      ? doc.images.length
      : doc.image || doc.coverImage
      ? 1
      : 0

    const categoryTitle =
      doc.category && typeof doc.category === 'object' ? doc.category.title : undefined

    return {
      id: doc.id || `album-${idx}`,
      title: doc.title || 'Untitled Album',
      slug: doc.slug || doc.id || `album-${idx}`,
      coverImage: cover,
      photoCount,
      categoryTitle,
    }
  })
}

/**
 * Fetch categories registered for the gallery collection.
 */
export async function getGalleryCategories(): Promise<any[]> {
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'categories' as any,
    where: {
      contentTypes: { contains: 'gallery' },
    },
    limit: 100,
    sort: 'title',
  })
  return result.docs || []
}

/**
 * Helper to resolve SEO for an album detail page.
 */
export function resolveAlbumSEO(
  album: NormalizedAlbumDetail,
  settings: SiteSettingsData | null,
  siteSEO: SiteSEOData | null,
) {
  return resolvePageSEO({
    page: {
      title: album.title,
      slug: album.slug,
      urlNamespace: 'gallery',
      seo: {
        metaTitle: `${album.title} | Campus Gallery | KMCT College of Engineering`,
        metaDescription: `Explore event photos and highlights from ${album.title} at KMCT College of Engineering.`,
        socialSharing: {
          image: album.coverUrl || undefined,
        },
      },
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })
}

/**
 * Helper to resolve SEO for the main gallery listing page.
 */
export function resolveGalleryListingSEO(
  page: any,
  settings: SiteSettingsData | null,
  siteSEO: SiteSEOData | null,
) {
  return resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: page.urlNamespace,
          seo: page.seo,
        }
      : {
          title: 'Campus Life & Moments | KMCT College of Engineering',
          slug: 'gallery',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })
}
