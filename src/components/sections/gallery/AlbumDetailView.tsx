import Link from 'next/link'
import Container from '@/components/layout/Container'
import { GalleryGrid } from '@/components/sections/gallery/GalleryGrid'
import { HiArrowLeft, HiOutlinePhotograph } from 'react-icons/hi'
import type { NormalizedAlbumDetail } from '@/lib/gallery/types'

export interface AlbumDetailViewProps {
  album: NormalizedAlbumDetail
}

export function AlbumDetailView({ album }: AlbumDetailViewProps) {
  const photoCount = album.photos.length

  return (
    <main className="bg-white min-h-screen pt-8 sm:pt-12 md:pt-16 pb-20 md:pb-28">
      <Container>
        {/* Back Navigation Button */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted hover:text-primary transition-colors group px-3 py-1.5 rounded-lg hover:bg-gray-50 -ml-3"
          >
            <HiArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Albums</span>
          </Link>
        </div>

        {/* Album Title Header */}
        <div className="max-w-4xl mb-10 sm:mb-14">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            {album.categoryTitle && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary">
                {album.categoryTitle}
              </span>
            )}

            {photoCount > 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted font-medium">
                <HiOutlinePhotograph className="w-4 h-4 text-muted/80" />
                <span>
                  {photoCount} {photoCount === 1 ? 'Photo' : 'Photos'}
                </span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-dark leading-[1.2]">
            {album.title}
          </h1>
        </div>
      </Container>

      {/* Photo Grid with Fullscreen Lightbox */}
      <GalleryGrid items={album.photos} />
    </main>
  )
}
export default AlbumDetailView
