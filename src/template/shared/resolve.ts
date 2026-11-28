import type { StaticImageData } from 'next/image'
import type { HeroData } from '@/types/hero.types'
import type { WhyKIICData } from './types'
import { whyKiicDefaults } from './defaults'

export interface ResolvedHeroData<TImage = string | StaticImageData | null> {
  title: string
  description: string
  backgroundImage: TImage
  imageAlt: string
}

/**
 * Normalizes any Payload media field (populated Document object, string URL/path, or ID)
 * into a clean string URL or null.
 */
export function resolveMediaField(field: unknown): string | null {
  if (!field) return null
  if (typeof field === 'string' && field.trim().length > 0) return field.trim()
  if (typeof field === 'object' && field !== null) {
    const obj = field as { url?: string; filename?: string; id?: string }
    if (typeof obj.url === 'string' && obj.url.trim().length > 0) return obj.url.trim()
    if (typeof obj.filename === 'string' && obj.filename.trim().length > 0) {
      return `/api/media/file/${obj.filename.trim()}`
    }
    return obj.id || null
  }
  return null
}

/**
 * Standardized resolver for Hero Section data.
 * Merges raw CMS overrides with template-specific developer defaults.
 */
export function resolveHeroData<TImage extends string | StaticImageData | null = string | StaticImageData | null>(
  heroOverride?: unknown,
  defaultHero?: {
    title?: string
    description?: string
    backgroundImage?: TImage
    imageAlt?: string
  },
): ResolvedHeroData<TImage> {
  const override = (heroOverride && typeof heroOverride === 'object' ? heroOverride : {}) as Record<
    string,
    unknown
  >

  const title =
    typeof override.title === 'string' && override.title.trim().length > 0
      ? override.title.trim()
      : (defaultHero?.title ?? '')

  const description =
    typeof override.description === 'string' && override.description.trim().length > 0
      ? override.description.trim()
      : (defaultHero?.description ?? '')

  const resolvedMedia = resolveMediaField(override.backgroundImage ?? override.image)
  const backgroundImage = (resolvedMedia ?? defaultHero?.backgroundImage ?? null) as TImage

  const imageAlt =
    typeof override.imageAlt === 'string' && override.imageAlt.trim().length > 0
      ? override.imageAlt.trim()
      : (defaultHero?.imageAlt || defaultHero?.title || 'Hero Background')

  return {
    title,
    description,
    backgroundImage,
    imageAlt,
  }
}

export function resolveWhyKiic(whyOverride: Record<string, unknown> | undefined): WhyKIICData {
  const rawTarget = whyOverride?.whyKIIC || whyOverride?.whyKiic || whyOverride
  const targetOverride = (rawTarget && typeof rawTarget === 'object' ? rawTarget : undefined) as
    Record<string, unknown> | undefined

  const rawWhyItems = targetOverride?.items as
    | Array<{
        id?: string
        title?: string
        icon?: string
        points?: Array<{ point?: string } | string>
      }>
    | undefined

  return {
    eyebrow:
      typeof targetOverride?.eyebrow === 'string' && targetOverride.eyebrow.trim().length > 0
        ? targetOverride.eyebrow.trim()
        : whyKiicDefaults.eyebrow,
    title:
      typeof targetOverride?.title === 'string' && targetOverride.title.trim().length > 0
        ? targetOverride.title.trim()
        : whyKiicDefaults.title,
    description:
      typeof targetOverride?.description === 'string' &&
      targetOverride.description.trim().length > 0
        ? targetOverride.description.trim()
        : whyKiicDefaults.description,
    items:
      Array.isArray(rawWhyItems) && rawWhyItems.length > 0
        ? rawWhyItems.map((item, idx) => {
            const pointsList = Array.isArray(item.points)
              ? item.points
                  .map((p) => (typeof p === 'string' ? p : (p as any)?.point))
                  .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
              : []
            return {
              id:
                typeof item.id === 'string' && item.id.trim().length > 0
                  ? item.id.trim()
                  : (whyKiicDefaults.items[idx]?.id ?? `why-${idx}`),
              title:
                typeof item.title === 'string' && item.title.trim().length > 0
                  ? item.title.trim()
                  : (whyKiicDefaults.items[idx]?.title ?? `Advantage ${idx + 1}`),
              icon:
                typeof item.icon === 'string' && item.icon.trim().length > 0
                  ? item.icon.trim()
                  : (whyKiicDefaults.items[idx]?.icon ?? 'briefcase'),
              points: Array.isArray(item.points)
                ? pointsList
                : (whyKiicDefaults.items[idx]?.points ?? []),
            }
          })
        : whyKiicDefaults.items,
  }
}
