import type { TemplateDefinition } from '../types'
import { committeesAndCellsFields } from './fields'
import { committeesAndCellsDefaults } from './defaults'
import { resolveCommitteesAndCellsData } from './resolve'
import { committeesAndCellsSections } from './sections'
import type { CommitteesAndCellsPageData } from './types'

export const committeesAndCellsTemplate: TemplateDefinition<CommitteesAndCellsPageData> = {
  key: 'committees-and-cells',
  label: 'Committees & Cells Template',
  fields: committeesAndCellsFields,
  defaults: committeesAndCellsDefaults,
  resolve: resolveCommitteesAndCellsData,
  sections: committeesAndCellsSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { CommitteesAndCellsTemplate } from './CommitteesAndCellsTemplate'
