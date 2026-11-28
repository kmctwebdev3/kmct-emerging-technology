import type { TemplateDefinition } from '../types'
import { galleryFields } from './fields'
import { galleryDefaults } from './defaults'
import { resolveGalleryData } from './resolve'
import { gallerySections } from './sections'
import type { GalleryPageData } from './types'

export const galleryTemplate: TemplateDefinition<GalleryPageData> = {
  key: 'gallery',
  label: 'Gallery Template',
  fields: galleryFields,
  defaults: galleryDefaults,
  resolve: resolveGalleryData,
  sections: gallerySections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
