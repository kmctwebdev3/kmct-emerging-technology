import type { TemplateDefinition } from '../types'
import { iedcFields } from './fields'
import { iedcDefaults } from './defaults'
import { resolveIedcData } from './resolve'
import { iedcSections } from './sections'
import type { IedcPageData } from './types'

export const iedcTemplate: TemplateDefinition<IedcPageData> = {
  key: 'iedc',
  label: 'IEDC Template',
  fields: iedcFields,
  defaults: iedcDefaults,
  resolve: resolveIedcData,
  sections: iedcSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { IedcTemplate } from './IedcTemplate'
