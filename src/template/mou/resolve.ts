import type { MouPageData, MouSectionsVisibility } from './types'
import { mouDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveMouData(overrides?: Record<string, unknown> | null): MouPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['mou'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object'
      ? rawOverrides.hero
      : undefined
  ) as Record<string, unknown> | undefined

  const introOverride = (
    rawOverrides.mouIntroduction && typeof rawOverrides.mouIntroduction === 'object'
      ? rawOverrides.mouIntroduction
      : undefined
  ) as Record<string, unknown> | undefined

  const highlightsOverride = (
    rawOverrides.highlights && typeof rawOverrides.highlights === 'object'
      ? rawOverrides.highlights
      : undefined
  ) as Record<string, unknown> | undefined

  const ctaOverride = (
    rawOverrides.cta && typeof rawOverrides.cta === 'object'
      ? rawOverrides.cta
      : undefined
  ) as Record<string, unknown> | undefined

  const galleryOverride = (
    rawOverrides.gallery && typeof rawOverrides.gallery === 'object'
      ? rawOverrides.gallery
      : undefined
  ) as Record<string, unknown> | undefined

  const visibility: MouSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : mouDefaults.visibility?.hero ?? true,
    mouIntroduction:
      typeof introOverride?.enabled === 'boolean'
        ? introOverride.enabled
        : mouDefaults.visibility?.mouIntroduction ?? true,
    highlights:
      typeof highlightsOverride?.enabled === 'boolean'
        ? highlightsOverride.enabled
        : mouDefaults.visibility?.highlights ?? true,
    cta:
      typeof ctaOverride?.enabled === 'boolean'
        ? ctaOverride.enabled
        : mouDefaults.visibility?.cta ?? true,
    gallery:
      typeof galleryOverride?.enabled === 'boolean'
        ? galleryOverride.enabled
        : mouDefaults.visibility?.gallery ?? true,
  }

  const hero = resolveHeroData(heroOverride, mouDefaults.hero)

  const mouIntroduction = {
    eyebrow:
      typeof introOverride?.eyebrow === 'string' && introOverride.eyebrow.trim()
        ? introOverride.eyebrow.trim()
        : mouDefaults.mouIntroduction.eyebrow,
    title:
      typeof introOverride?.title === 'string' && introOverride.title.trim()
        ? introOverride.title.trim()
        : mouDefaults.mouIntroduction.title,
    description:
      typeof introOverride?.description === 'string' && introOverride.description.trim()
        ? introOverride.description.trim()
        : mouDefaults.mouIntroduction.description,
    image: resolveMediaField(introOverride?.image) ?? mouDefaults.mouIntroduction.image,
    imageAlt:
      typeof introOverride?.imageAlt === 'string' && introOverride.imageAlt.trim()
        ? introOverride.imageAlt.trim()
        : mouDefaults.mouIntroduction.imageAlt,
  }

  const rawItems = Array.isArray(highlightsOverride?.items) ? highlightsOverride.items : null
  const highlights = {
    eyebrow:
      typeof highlightsOverride?.eyebrow === 'string' && highlightsOverride.eyebrow.trim()
        ? highlightsOverride.eyebrow.trim()
        : mouDefaults.highlights.eyebrow,
    title:
      typeof highlightsOverride?.title === 'string' && highlightsOverride.title.trim()
        ? highlightsOverride.title.trim()
        : mouDefaults.highlights.title,
    items:
      rawItems && rawItems.length > 0
        ? rawItems.map((item: any, idx: number) => {
            const fallbackItem = mouDefaults.highlights.items[idx]
            return {
              id: typeof item?.id === 'string' ? item.id : fallbackItem?.id || `highlight-${idx}`,
              title:
                typeof item?.title === 'string' && item.title.trim()
                  ? item.title.trim()
                  : fallbackItem?.title || '',
              description:
                typeof item?.description === 'string'
                  ? item.description.trim()
                  : fallbackItem?.description || '',
              image: resolveMediaField(item?.image) ?? fallbackItem?.image ?? null,
              imageAlt:
                typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                  ? item.imageAlt.trim()
                  : fallbackItem?.imageAlt || item?.title || '',
            }
          })
        : mouDefaults.highlights.items,
  }

  const cta = {
    title:
      typeof ctaOverride?.title === 'string' && ctaOverride.title.trim()
        ? ctaOverride.title.trim()
        : mouDefaults.cta.title,
    description:
      typeof ctaOverride?.description === 'string' && ctaOverride.description.trim()
        ? ctaOverride.description.trim()
        : mouDefaults.cta.description,
    buttonText:
      typeof ctaOverride?.buttonText === 'string' && ctaOverride.buttonText.trim()
        ? ctaOverride.buttonText.trim()
        : mouDefaults.cta.buttonText,
    buttonLink:
      typeof ctaOverride?.buttonLink === 'string' && ctaOverride.buttonLink.trim()
        ? ctaOverride.buttonLink.trim()
        : mouDefaults.cta.buttonLink,
  }

  const rawGalleryImages = Array.isArray(galleryOverride?.images)
    ? galleryOverride.images
    : null
  const gallery = {
    eyebrow:
      typeof galleryOverride?.eyebrow === 'string' && galleryOverride.eyebrow.trim()
        ? galleryOverride.eyebrow.trim()
        : mouDefaults.gallery.eyebrow,
    title:
      typeof galleryOverride?.title === 'string' && galleryOverride.title.trim()
        ? galleryOverride.title.trim()
        : mouDefaults.gallery.title,
    images:
      rawGalleryImages && rawGalleryImages.length > 0
        ? rawGalleryImages.map((img: any, idx: number) => {
            const fallbackImg = mouDefaults.gallery.images[idx]
            return {
              id: typeof img?.id === 'string' ? img.id : fallbackImg?.id || `gal-${idx}`,
              image: resolveMediaField(img?.image) ?? fallbackImg?.image ?? null,
              imageAlt:
                typeof img?.imageAlt === 'string' && img.imageAlt.trim()
                  ? img.imageAlt.trim()
                  : fallbackImg?.imageAlt || img?.title || '',
              title:
                typeof img?.title === 'string' && img.title.trim()
                  ? img.title.trim()
                  : fallbackImg?.title || '',
            }
          })
        : mouDefaults.gallery.images,
  }

  return {
    hero,
    mouIntroduction,
    highlights,
    cta,
    gallery,
    visibility,
  }
}
