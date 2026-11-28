import type { TemplateDefinition } from '../types'
import { placementFields } from './fields'
import { placementDefaults } from './defaults'
import { resolvePlacementData } from './resolve'
import { placementSections } from './sections'
import type { PlacementPageData } from './types'

export const placementTemplate: TemplateDefinition<PlacementPageData> = {
  key: 'placement',
  label: 'Placement Hub Template',
  fields: placementFields,
  defaults: placementDefaults,
  resolve: resolvePlacementData,
  sections: placementSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { PlacementTemplate } from './PlacementTemplate'
