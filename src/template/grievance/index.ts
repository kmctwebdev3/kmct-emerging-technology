import type { TemplateDefinition } from '../types'
import { grievanceFields } from './fields'
import { grievanceDefaults } from './defaults'
import { resolveGrievanceData } from './resolve'
import { grievanceSections } from './sections'
import type { GrievancePageData } from './types'

export const grievanceTemplate: TemplateDefinition<GrievancePageData> = {
  key: 'grievance',
  label: 'Grievance Template',
  fields: grievanceFields,
  defaults: grievanceDefaults,
  resolve: resolveGrievanceData,
  sections: grievanceSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { GrievanceTemplate } from './GrievanceTemplate'
