import type { TemplateDefinition } from '../types'
import { departmentFields } from './fields'
import { departmentDefaults } from './defaults'
import { resolveDepartmentData } from './resolve'
import { departmentSections } from './sections'
import type { DepartmentPageData } from './types'

export const departmentTemplate: TemplateDefinition<DepartmentPageData> = {
  key: 'department',
  label: 'Department Template',
  fields: departmentFields,
  defaults: departmentDefaults,
  resolve: resolveDepartmentData,
  sections: departmentSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { DepartmentTemplate } from './DepartmentTemplate'
