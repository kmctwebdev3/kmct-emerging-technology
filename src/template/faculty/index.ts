import type { TemplateDefinition } from '../types'
import { facultyFields } from './fields'
import { facultyDefaults } from './defaults'
import { resolveFacultyData } from './resolve'
import { facultySections } from './sections'
import type { FacultyPageData } from './types'

export const facultyTemplate: TemplateDefinition<FacultyPageData> = {
  key: 'faculty',
  label: 'Faculty Directory Template',
  fields: facultyFields,
  defaults: facultyDefaults,
  resolve: resolveFacultyData,
  sections: facultySections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
