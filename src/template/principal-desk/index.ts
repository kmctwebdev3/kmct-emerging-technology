import type { TemplateDefinition } from '../types'
import { principalDeskFields } from './fields'
import { principalDeskDefaults } from './defaults'
import { resolvePrincipalDeskData } from './resolve'
import { principalDeskSections } from './sections'
import type { PrincipalDeskPageData } from './types'

export const principalDeskTemplate: TemplateDefinition<PrincipalDeskPageData> = {
  key: 'principal-desk',
  label: 'Principal Desk',
  fields: principalDeskFields,
  defaults: principalDeskDefaults,
  resolve: resolvePrincipalDeskData,
  sections: principalDeskSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export * from './PrincipalDeskTemplate'
