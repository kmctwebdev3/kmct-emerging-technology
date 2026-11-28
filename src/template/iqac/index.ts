import type { TemplateDefinition } from '../types'
import { iqacFields } from './fields'
import { iqacDefaults } from './defaults'
import { resolveIqacData } from './resolve'
import { iqacSections } from './sections'
import type { IqacPageData } from './types'

export const iqacTemplate: TemplateDefinition<IqacPageData> = {
  key: 'iqac',
  label: 'IQAC Template',
  fields: iqacFields,
  defaults: iqacDefaults,
  resolve: resolveIqacData,
  sections: iqacSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { IqacTemplate } from './IqacTemplate'
export { default } from './IqacTemplate'

