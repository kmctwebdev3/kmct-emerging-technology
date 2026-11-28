import type { TemplateDefinition } from '../types'
import { alumniFields } from './fields'
import { alumniDefaults } from './defaults'
import { resolveAlumniData } from './resolve'
import { alumniSections } from './sections'
import type { AlumniPageData } from './types'

export const alumniTemplate: TemplateDefinition<AlumniPageData> = {
  key: 'alumni',
  label: 'Alumni Template',
  fields: alumniFields,
  defaults: alumniDefaults,
  resolve: resolveAlumniData,
  sections: alumniSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { AlumniTemplate } from './AlumniTemplate'
