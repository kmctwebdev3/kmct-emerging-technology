import type { TemplateDefinition } from '../types'
import { admissionFields } from './fields'
import { admissionDefaults } from './defaults'
import { resolveAdmissionData } from './resolve'
import { admissionSections } from './sections'
import type { AdmissionPageData } from './types'

export const admissionTemplate: TemplateDefinition<AdmissionPageData> = {
  key: 'admission',
  label: 'Admission',
  fields: admissionFields,
  defaults: admissionDefaults,
  resolve: resolveAdmissionData,
  sections: admissionSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export * from './AdmissionTemplate'
