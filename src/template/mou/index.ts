import type { TemplateDefinition } from '../types'
import { mouFields } from './fields'
import { mouDefaults } from './defaults'
import { resolveMouData } from './resolve'
import { mouSections } from './sections'
import type { MouPageData } from './types'

export const mouTemplate: TemplateDefinition<MouPageData> = {
  key: 'mou',
  label: 'MoU Template',
  fields: mouFields,
  defaults: mouDefaults,
  resolve: resolveMouData,
  sections: mouSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { MouTemplate } from './MouTemplate'
