import Link from 'next/link'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import { Animate } from '@/components/animations'
import { HiOutlinePhotograph } from 'react-icons/hi'

export interface AlbumCardItem {
  id: string
  title: string
  slug: string
  coverImage: any
  photoCount?: number
  categoryTitle?: string
}

export interface AlbumCardProps {
  album: AlbumCardItem
  delay?: number
}

export default function AlbumCard({ album, delay = 0 }: AlbumCardProps) {
  const count = typeof album.photoCount === 'number' ? album.photoCount : 0

  return (
    <Animate variant="fadeUp" delay={delay} duration={0.45}>
      <Link
        href={`/gallery/${album.slug}`}
        className="group relative block w-full overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 aspect-4/3 sm:aspect-5/4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-label={`View album: ${album.title}`}
      >
        {/* Cover Image */}
        <OptimizedImage
          src={album.coverImage}
          alt={album.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent pointer-events-none transition-opacity duration-300 group-hover:from-black/90" />

        {/* Top Badges (Category & Photo Count) */}
        <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between pointer-events-none z-10 gap-2">
          {album.categoryTitle ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 backdrop-blur-md text-white border border-white/25 truncate max-w-[60%]">
              {album.categoryTitle}
            </span>
          ) : (
            <div />
          )}

          {count > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/45 backdrop-blur-md text-white border border-white/20 shrink-0">
              <HiOutlinePhotograph className="w-3.5 h-3.5 text-white/90" />
              <span>{count} {count === 1 ? 'Photo' : 'Photos'}</span>
            </span>
          )}
        </div>

        {/* Bottom Details */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 pointer-events-none z-10">
          <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl leading-snug drop-shadow-sm line-clamp-2 group-hover:text-white transition-colors">
            {album.title}
          </h3>
        </div>
      </Link>
    </Animate>
  )
}
export { AlbumCard }
