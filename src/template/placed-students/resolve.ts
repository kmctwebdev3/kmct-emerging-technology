import type { PlacedStudentsPageData, PlacedStudentsSectionsVisibility } from './types'
import { placedStudentsDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolvePlacedStudentsData(overrides?: Record<string, unknown> | null): PlacedStudentsPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['placedStudents'] ?? (overrides as Record<string, unknown>)['placed-students'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined

  const visibility: PlacedStudentsSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : placedStudentsDefaults.visibility.hero,
  }

  const hero = resolveHeroData(heroOverride, placedStudentsDefaults.hero)

  const directoryOverride = (
    rawOverrides.directory && typeof rawOverrides.directory === 'object'
      ? rawOverrides.directory
      : undefined
  ) as Record<string, unknown> | undefined

  const directory = {
    eyebrow:
      typeof directoryOverride?.eyebrow === 'string' && directoryOverride.eyebrow.trim()
        ? directoryOverride.eyebrow.trim()
        : placedStudentsDefaults.directory.eyebrow,
    title:
      typeof directoryOverride?.title === 'string' && directoryOverride.title.trim()
        ? directoryOverride.title.trim()
        : placedStudentsDefaults.directory.title,
    description:
      typeof directoryOverride?.description === 'string' && directoryOverride.description.trim()
        ? directoryOverride.description.trim()
        : placedStudentsDefaults.directory.description,
    itemsPerPage:
      typeof directoryOverride?.itemsPerPage === 'number' && directoryOverride.itemsPerPage > 0
        ? directoryOverride.itemsPerPage
        : placedStudentsDefaults.directory.itemsPerPage,
  }

  return { hero, directory, visibility }
}
