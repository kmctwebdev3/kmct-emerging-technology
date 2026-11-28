import type { GalleryPageData, GallerySectionsVisibility } from './types'
import { galleryDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveGalleryData(overrides?: Record<string, unknown> | null): GalleryPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['gallery'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined

  const visibility: GallerySectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : galleryDefaults.visibility.hero,
  }

  const hero = resolveHeroData(heroOverride, galleryDefaults.hero)

  return { hero, visibility }
}
