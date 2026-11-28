import type { TemplateDefinition } from '../types'
import { governingBodyFields } from './fields'
import { governingBodyDefaults } from './defaults'
import { resolveGoverningBodyData } from './resolve'
import { governingBodySections } from './sections'
import type { GoverningBodyPageData } from './types'

export const governingBodyTemplate: TemplateDefinition<GoverningBodyPageData> = {
  key: 'governing-body',
  label: 'Governing Body Template',
  fields: governingBodyFields,
  defaults: governingBodyDefaults,
  resolve: resolveGoverningBodyData,
  sections: governingBodySections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
