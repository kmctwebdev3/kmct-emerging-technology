import type {
  CommitteesAndCellsPageData,
  CommitteesAndCellsSectionsVisibility,
  CommitteeItem,
  CommitteeMember,
} from './types'
import { committeesAndCellsDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveCommitteesAndCellsData(
  overrides?: Record<string, unknown> | null
): CommitteesAndCellsPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['committees-and-cells'] ?? (overrides as Record<string, unknown>)['committeesAndCells'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object'
      ? rawOverrides.hero
      : undefined
  ) as Record<string, unknown> | undefined

  const listOverride = (
    rawOverrides.committeesList && typeof rawOverrides.committeesList === 'object'
      ? rawOverrides.committeesList
      : undefined
  ) as Record<string, unknown> | undefined

  const visibility: CommitteesAndCellsSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : committeesAndCellsDefaults.visibility?.hero ?? true,
    committeesList:
      typeof listOverride?.enabled === 'boolean'
        ? listOverride.enabled
        : committeesAndCellsDefaults.visibility?.committeesList ?? true,
  }

  const hero = resolveHeroData(heroOverride, committeesAndCellsDefaults.hero)

  const defaultList = committeesAndCellsDefaults.committeesList

  let items: CommitteeItem[] = defaultList.items
  if (Array.isArray(listOverride?.items) && listOverride.items.length > 0) {
    items = listOverride.items.map((rawItem: any, idx: number) => {
      const defaultItem = defaultList.items[idx]
      const rawMembers = Array.isArray(rawItem?.members)
        ? rawItem.members
        : defaultItem?.members || []
      const members: CommitteeMember[] = rawMembers.map((m: any, mIdx: number) => ({
        id: m?.id || `member-${idx}-${mIdx}`,
        name: typeof m?.name === 'string' && m.name.trim() ? m.name.trim() : 'Committee Member',
        designation:
          typeof m?.designation === 'string' && m.designation.trim()
            ? m.designation.trim()
            : 'Member',
      }))

      return {
        id: rawItem?.id || defaultItem?.id || `committee-${idx}`,
        title:
          typeof rawItem?.title === 'string' && rawItem.title.trim()
            ? rawItem.title.trim()
            : defaultItem?.title || 'Committee',
        coordinatorLabel:
          typeof rawItem?.coordinatorLabel === 'string' && rawItem.coordinatorLabel.trim()
            ? rawItem.coordinatorLabel.trim()
            : defaultItem?.coordinatorLabel || 'COORDINATOR',
        coordinatorName:
          typeof rawItem?.coordinatorName === 'string' && rawItem.coordinatorName.trim()
            ? rawItem.coordinatorName.trim()
            : defaultItem?.coordinatorName || 'Coordinator Name',
        coordinatorDesignation:
          typeof rawItem?.coordinatorDesignation === 'string' &&
          rawItem.coordinatorDesignation.trim()
            ? rawItem.coordinatorDesignation.trim()
            : defaultItem?.coordinatorDesignation || '',
        category:
          typeof rawItem?.category === 'string' && rawItem.category.trim()
            ? rawItem.category.trim()
            : defaultItem?.category || 'statutory',
        modalEyebrow:
          typeof rawItem?.modalEyebrow === 'string' && rawItem.modalEyebrow.trim()
            ? rawItem.modalEyebrow.trim()
            : defaultItem?.modalEyebrow || '• GOVERNANCE & LEADERSHIP',
        modalTitle:
          typeof rawItem?.modalTitle === 'string' && rawItem.modalTitle.trim()
            ? rawItem.modalTitle.trim()
            : defaultItem?.modalTitle || 'Key Committee Members',
        modalDescription:
          typeof rawItem?.modalDescription === 'string' && rawItem.modalDescription.trim()
            ? rawItem.modalDescription.trim()
            : defaultItem?.modalDescription || '',
        members,
      }
    })
  }

  const committeesList = {
    eyebrow:
      typeof listOverride?.eyebrow === 'string' && listOverride.eyebrow.trim()
        ? listOverride.eyebrow.trim()
        : defaultList.eyebrow,
    title:
      typeof listOverride?.title === 'string' && listOverride.title.trim()
        ? listOverride.title.trim()
        : defaultList.title,
    description:
      typeof listOverride?.description === 'string' && listOverride.description.trim()
        ? listOverride.description.trim()
        : defaultList.description,
    categories: defaultList.categories,
    items,
  }

  return {
    visibility,
    hero,
    committeesList,
  }
}
