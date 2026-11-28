import type { TemplateDefinition } from '../types'
import { facilitiesFields } from './fields'
import { facilitiesDefaults } from './defaults'
import { resolveFacilitiesData } from './resolve'
import { facilitiesSections } from './sections'
import type { FacilitiesPageData } from './types'

export const facilitiesTemplate: TemplateDefinition<FacilitiesPageData> = {
  key: 'facilities',
  label: 'Facilities Template',
  fields: facilitiesFields,
  defaults: facilitiesDefaults,
  resolve: resolveFacilitiesData,
  sections: facilitiesSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { FacilitiesTemplate } from './FacilitiesTemplate'
