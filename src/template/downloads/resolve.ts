import type { DownloadsPageData } from './types'
import { downloadsDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveDownloadsData(overrides?: any | Record<string, unknown>): DownloadsPageData {
  const rawOverrides = ((overrides as any)?.downloads || overrides || {}) as Record<string, unknown>
  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined
  const headerOverride = (
    rawOverrides.header && typeof rawOverrides.header === 'object' ? rawOverrides.header : undefined
  ) as Record<string, unknown> | undefined

  const visibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride?.enabled
        : (downloadsDefaults.visibility?.hero ?? false),
    downloadsList:
      typeof (rawOverrides as any)?.downloadsList?.enabled === 'boolean'
        ? (rawOverrides as any).downloadsList.enabled
        : (downloadsDefaults.visibility?.downloadsList ?? true),
  }

  const hero = resolveHeroData(heroOverride, downloadsDefaults.hero)

  const header = {
    eyebrow:
      typeof headerOverride?.eyebrow === 'string' && headerOverride.eyebrow.trim().length > 0
        ? headerOverride.eyebrow.trim()
        : downloadsDefaults.header.eyebrow,
    title:
      typeof headerOverride?.title === 'string' && headerOverride.title.trim().length > 0
        ? headerOverride.title.trim()
        : downloadsDefaults.header.title,
    allLabel:
      typeof headerOverride?.allLabel === 'string' && headerOverride.allLabel.trim().length > 0
        ? headerOverride.allLabel.trim()
        : downloadsDefaults.header.allLabel || 'All Documents',
    searchPlaceholder:
      typeof headerOverride?.searchPlaceholder === 'string' &&
      headerOverride.searchPlaceholder.trim().length > 0
        ? headerOverride.searchPlaceholder.trim()
        : downloadsDefaults.header.searchPlaceholder || 'Search documents...',
  }

  return { hero, header, visibility }
}
