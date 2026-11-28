import type { HeroData } from '@/types/hero.types'

export interface CommitteeMember {
  id?: string
  name: string
  designation: string
}

export interface CommitteeItem {
  id?: string
  title: string
  category?: 'statutory' | 'academic' | 'welfare' | 'research' | string
  coordinatorLabel?: string
  coordinatorName: string
  coordinatorDesignation?: string
  modalEyebrow?: string
  modalTitle?: string
  modalDescription?: string
  members: CommitteeMember[]
}

export interface CommitteeCategoryOption {
  id: string
  label: string
}

export interface CommitteesListData {
  eyebrow?: string
  title?: string
  description?: string
  categories?: CommitteeCategoryOption[]
  items: CommitteeItem[]
}

export interface CommitteesAndCellsSectionsVisibility {
  hero?: boolean
  committeesList?: boolean
}

export interface CommitteesAndCellsPageData {
  hero: HeroData
  committeesList: CommitteesListData
  visibility?: CommitteesAndCellsSectionsVisibility
}
