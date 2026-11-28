import type { BlogPageData } from './types'
import { blogDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveBlogData(overrides?: any | Record<string, unknown>): BlogPageData {
  const rawOverrides = ((overrides as any)?.blog || overrides || {}) as Record<string, unknown>
  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined
  const gridOverride = (
    rawOverrides.grid && typeof rawOverrides.grid === 'object' ? rawOverrides.grid : undefined
  ) as Record<string, unknown> | undefined
  const ctaOverride = (
    rawOverrides.cta && typeof rawOverrides.cta === 'object' ? rawOverrides.cta : undefined
  ) as Record<string, unknown> | undefined

  const visibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride?.enabled
        : (blogDefaults.visibility?.hero ?? true),
    grid:
      typeof gridOverride?.enabled === 'boolean'
        ? gridOverride?.enabled
        : (blogDefaults.visibility?.grid ?? true),
    cta:
      typeof ctaOverride?.enabled === 'boolean'
        ? ctaOverride?.enabled
        : (blogDefaults.visibility?.cta ?? true),
  }

  const hero = resolveHeroData(heroOverride, blogDefaults.hero)

  const grid = {
    eyebrow:
      typeof gridOverride?.eyebrow === 'string'
        ? gridOverride.eyebrow.trim()
        : blogDefaults.grid.eyebrow,
    title:
      typeof gridOverride?.title === 'string' && gridOverride.title.trim().length > 0
        ? gridOverride.title.trim()
        : blogDefaults.grid.title,
  }

  const cta = {
    title:
      typeof ctaOverride?.title === 'string' && ctaOverride.title.trim().length > 0
        ? ctaOverride.title.trim()
        : blogDefaults.cta?.title || '',
    description:
      typeof ctaOverride?.description === 'string' && ctaOverride.description.trim().length > 0
        ? ctaOverride.description.trim()
        : blogDefaults.cta?.description || '',
    buttonLabel:
      typeof ctaOverride?.buttonLabel === 'string' && ctaOverride.buttonLabel.trim().length > 0
        ? ctaOverride.buttonLabel.trim()
        : blogDefaults.cta?.buttonLabel || '',
    buttonLink:
      typeof ctaOverride?.buttonLink === 'string' && ctaOverride.buttonLink.trim().length > 0
        ? ctaOverride.buttonLink.trim()
        : blogDefaults.cta?.buttonLink || '',
  }

  return { hero, grid, cta, visibility }
}
