import { getGalleryAlbums } from '@/lib/gallery/queries'
import { AlbumGrid } from '@/components/sections/gallery/AlbumGrid'

export interface GalleryAlbumsSectionProps {
  categorySlug?: string
}

export async function GalleryAlbumsSection({ categorySlug }: GalleryAlbumsSectionProps) {
  const albums = await getGalleryAlbums({ categorySlug })
  return <AlbumGrid albums={albums} />
}
export default GalleryAlbumsSection
