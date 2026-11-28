export interface GalleryHeroData {
  title: string
  description: string
  backgroundImage: string | null
  imageAlt: string
}

export interface GallerySectionsVisibility {
  hero: boolean
}

export interface GalleryPageData {
  hero: GalleryHeroData
  visibility: GallerySectionsVisibility
}
