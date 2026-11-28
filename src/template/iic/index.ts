import type { TemplateDefinition } from '../types'
import { iicFields } from './fields'
import { iicDefaults } from './defaults'
import { resolveIicData } from './resolve'
import { iicSections } from './sections'
import type { IicPageData } from './types'

export const iicTemplate: TemplateDefinition<IicPageData> = {
  key: 'iic',
  label: "Institution's Innovation Council (IIC) Template",
  fields: iicFields,
  defaults: iicDefaults,
  resolve: resolveIicData,
  sections: iicSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { IicTemplate } from './IicTemplate'
