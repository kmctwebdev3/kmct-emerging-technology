import type { TemplateDefinition } from '../types'
import { clubsAndAssociationsFields } from './fields'
import { clubsAndAssociationsDefaults } from './defaults'
import { resolveClubsAndAssociationsData } from './resolve'
import { clubsAndAssociationsSections } from './sections'
import type { ClubsAndAssociationsPageData } from './types'

export const clubsAndAssociationsTemplate: TemplateDefinition<ClubsAndAssociationsPageData> = {
  key: 'clubs-and-associations',
  label: 'Clubs & Associations Template',
  fields: clubsAndAssociationsFields,
  defaults: clubsAndAssociationsDefaults,
  resolve: resolveClubsAndAssociationsData,
  sections: clubsAndAssociationsSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export * from './ClubsAndAssociationsTemplate'
