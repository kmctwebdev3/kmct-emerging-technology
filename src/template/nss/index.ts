import type { TemplateDefinition } from '../types'
import { nssFields } from './fields'
import { nssDefaults } from './defaults'
import { resolveNssData } from './resolve'
import { nssSections } from './sections'
import type { NssPageData } from './types'

export const nssTemplate: TemplateDefinition<NssPageData> = {
  key: 'nss',
  label: 'National Service Scheme (NSS) Template',
  fields: nssFields,
  defaults: nssDefaults,
  resolve: resolveNssData,
  sections: nssSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { NssTemplate } from './NssTemplate'
