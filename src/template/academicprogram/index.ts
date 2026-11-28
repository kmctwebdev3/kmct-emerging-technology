import type { TemplateDefinition } from '../types'
import { academicProgramFields } from './fields'
import { academicProgramDefaults } from './defaults'
import { resolveAcademicProgramData } from './resolve'
import { academicProgramSections } from './sections'
import type { AcademicProgramPageData } from './types'

export const academicProgramTemplate: TemplateDefinition<AcademicProgramPageData> = {
  key: 'academicprogram',
  label: 'Academic Program Template',
  fields: academicProgramFields,
  defaults: academicProgramDefaults,
  resolve: resolveAcademicProgramData,
  sections: academicProgramSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { AcademicProgramTemplate } from './AcademicProgramTemplate'
