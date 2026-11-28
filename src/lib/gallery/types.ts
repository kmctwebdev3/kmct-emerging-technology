import type { GalleryItem } from '@/components/sections/gallery/GalleryGrid'
import type { AlbumCardItem } from '@/components/sections/gallery/AlbumCard'

export type { AlbumCardItem }

export interface NormalizedAlbumDetail {
  id: string
  title: string
  slug: string
  categoryTitle?: string | null
  coverUrl?: string | null
  photos: GalleryItem[]
}
