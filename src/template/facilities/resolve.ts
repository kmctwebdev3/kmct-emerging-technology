import type {
  FacilitiesPageData,
  FacilitiesHeroData,
  FacilitiesIntroData,
  FacilitiesGridData,
  FacilityItem,
  FacilitiesSectionsVisibility,
} from './types'
import { facilitiesDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

/**
 * Resolves final Facilities template data by merging admin overrides with developer defaults.
 */
export function resolveFacilitiesData(
  overrides?: Record<string, unknown>,
): FacilitiesPageData {
  // If overrides is the full doc: doc.facilities has { hero, intro, facilities }
  // If overrides is already doc.facilities: it has { hero, intro, facilities } directly
  let dataGroup = (overrides || {}) as Record<string, any>
  if (
    !('hero' in dataGroup || 'intro' in dataGroup) &&
    dataGroup.facilities &&
    typeof dataGroup.facilities === 'object' &&
    ('hero' in dataGroup.facilities || 'intro' in dataGroup.facilities)
  ) {
    dataGroup = dataGroup.facilities
  }

  const heroOverride = (
    dataGroup.hero && typeof dataGroup.hero === 'object' ? dataGroup.hero : undefined
  ) as Record<string, unknown> | undefined

  const introOverride = (
    dataGroup.intro && typeof dataGroup.intro === 'object' ? dataGroup.intro : undefined
  ) as Record<string, unknown> | undefined

  const gridOverride = (
    dataGroup.facilities && typeof dataGroup.facilities === 'object'
      ? dataGroup.facilities
      : undefined
  ) as Record<string, unknown> | undefined

  const visOverride = (
    dataGroup.visibility && typeof dataGroup.visibility === 'object'
      ? dataGroup.visibility
      : undefined
  ) as Record<string, unknown> | undefined

  // 1. Resolve Section Visibility
  const visibility: FacilitiesSectionsVisibility = {
    hero:
      typeof visOverride?.hero === 'boolean'
        ? visOverride.hero
        : typeof heroOverride?.enabled === 'boolean'
          ? heroOverride.enabled
          : (facilitiesDefaults.visibility?.hero ?? true),
    intro:
      typeof visOverride?.intro === 'boolean'
        ? visOverride.intro
        : typeof introOverride?.enabled === 'boolean'
          ? introOverride.enabled
          : (facilitiesDefaults.visibility?.intro ?? true),
    facilities:
      typeof visOverride?.facilities === 'boolean'
        ? visOverride.facilities
        : typeof gridOverride?.enabled === 'boolean'
          ? gridOverride.enabled
          : (facilitiesDefaults.visibility?.facilities ?? true),
  }

  // 2. Hero Section
  const hero = resolveHeroData(heroOverride, facilitiesDefaults.hero)

  // 3. Intro Section
  const intro: FacilitiesIntroData = {
    eyebrow:
      typeof introOverride?.eyebrow === 'string'
        ? introOverride.eyebrow.trim()
        : facilitiesDefaults.intro.eyebrow,
    title:
      typeof introOverride?.title === 'string' && introOverride.title.trim().length > 0
        ? introOverride.title.trim()
        : facilitiesDefaults.intro.title,
    highlightText:
      typeof introOverride?.highlightText === 'string'
        ? introOverride.highlightText.trim()
        : facilitiesDefaults.intro.highlightText,
    description:
      typeof introOverride?.description === 'string' && introOverride.description.trim().length > 0
        ? introOverride.description.trim()
        : facilitiesDefaults.intro.description,
  }

  // 4. Facilities Grid Section
  let items: FacilityItem[] = facilitiesDefaults.facilities.items
  if (Array.isArray(gridOverride?.items) && gridOverride.items.length > 0) {
    items = gridOverride.items.map((item: any, idx: number) => {
        const fallback = facilitiesDefaults.facilities.items[idx]
        const itemImageResolved = resolveMediaField(item?.image)
        let gallery: string[] | undefined = undefined
        if (Array.isArray(item?.gallery) && item.gallery.length > 0) {
          gallery = item.gallery
            .map((g: any) => resolveMediaField(g?.image || g))
            .filter(Boolean) as string[]
        }

        return {
          id: item?.id || fallback?.id || `facility-${idx}`,
          title:
            typeof item?.title === 'string' && item.title.trim().length > 0
              ? item.title.trim()
              : fallback?.title || 'Facility',
          description:
            typeof item?.description === 'string' && item.description.trim().length > 0
              ? item.description.trim()
              : fallback?.description || '',
          image: itemImageResolved || fallback?.image || '/assets/facilities/facility-hero.jpg',
          gallery:
            gallery && gallery.length > 0
              ? gallery
              : itemImageResolved
                ? [itemImageResolved]
                : fallback?.gallery || ['/assets/facilities/facility-hero.jpg'],
          imageAlt:
            typeof item?.imageAlt === 'string' && item.imageAlt.trim().length > 0
              ? item.imageAlt.trim()
              : fallback?.imageAlt || item?.title || 'Facility',
          href: typeof item?.href === 'string' ? item.href.trim() : fallback?.href || '#',
        }
      })
    }

  const facilities: FacilitiesGridData = {
    items,
  }

  return {
    hero,
    intro,
    facilities,
    visibility,
  }
}
