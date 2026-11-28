import React from 'react'
import Container from '@/components/layout/Container'
import AlbumCard, { type AlbumCardItem } from './AlbumCard'
import { HiOutlinePhotograph } from 'react-icons/hi'

export interface AlbumGridProps {
  albums: AlbumCardItem[]
  className?: string
}

export default function AlbumGrid({ albums, className = '' }: AlbumGridProps) {
  if (!albums || albums.length === 0) {
    return (
      <Container className={className}>
        <div className="text-center py-20 px-6 bg-gray-50/75 rounded-3xl border border-gray-100 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
            <HiOutlinePhotograph className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-dark mb-2">No Gallery Albums Yet</h3>
          <p className="text-muted text-sm leading-relaxed max-w-md mx-auto">
            Stay tuned! Campus events, celebrations, and activity photo albums will be published here soon.
          </p>
        </div>
      </Container>
    )
  }

  return (
    <Container className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
        {albums.map((album, index) => (
          <AlbumCard
            key={album.id || album.slug || `album-${index}`}
            album={album}
            delay={0.05 * (index % 6)}
          />
        ))}
      </div>
    </Container>
  )
}
export { AlbumGrid }
