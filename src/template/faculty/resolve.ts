import type { FacultyPageData, FacultySectionsVisibility } from './types'
import { facultyDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveFacultyData(overrides?: Record<string, unknown> | null): FacultyPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['faculty'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined

  const visibility: FacultySectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : facultyDefaults.visibility.hero,
  }

  const hero = resolveHeroData(heroOverride, facultyDefaults.hero)

  return { hero, visibility }
}
