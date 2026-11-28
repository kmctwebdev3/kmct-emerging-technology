import type { TemplateDefinition } from '../types'
import type { PlacedStudentsPageData } from './types'
import { placedStudentsDefaults } from './defaults'
import { resolvePlacedStudentsData } from './resolve'
import { placedStudentsSections } from './sections'
import { placedStudentsFields } from './fields'
import { PlacedStudentsTemplate } from './PlacedStudentsTemplate'

export const placedStudentsTemplate: TemplateDefinition<PlacedStudentsPageData> = {
  key: 'placed-students',
  label: 'Placed Students Directory Template',
  fields: placedStudentsFields,
  defaults: placedStudentsDefaults,
  resolve: resolvePlacedStudentsData,
  sections: placedStudentsSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { PlacedStudentsTemplate } from './PlacedStudentsTemplate'
