import type { TemplateDefinition } from '../types'
import { researchAndDevelopmentFields } from './fields'
import { researchAndDevelopmentDefaults } from './defaults'
import { resolveResearchAndDevelopmentData } from './resolve'
import { researchAndDevelopmentSections } from './sections'
import type { ResearchAndDevelopmentPageData } from './types'

export const researchAndDevelopmentTemplate: TemplateDefinition<ResearchAndDevelopmentPageData> = {
  key: 'research-and-development',
  label: 'Research & Development (R&D) Cell Template',
  fields: researchAndDevelopmentFields,
  defaults: researchAndDevelopmentDefaults,
  resolve: resolveResearchAndDevelopmentData,
  sections: researchAndDevelopmentSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { ResearchAndDevelopmentTemplate } from './ResearchAndDevelopmentTemplate'
