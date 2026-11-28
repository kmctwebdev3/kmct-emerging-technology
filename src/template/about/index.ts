import type { TemplateDefinition } from '../types'
import { aboutFields } from './fields'
import { aboutDefaults } from './defaults'
import { resolveAboutData } from './resolve'
import { aboutSections } from './sections'
import type { AboutPageData } from './types'

export const aboutTemplate: TemplateDefinition<AboutPageData> = {
  key: 'about',
  label: 'About Template',
  fields: aboutFields,
  defaults: aboutDefaults,
  resolve: resolveAboutData,
  sections: aboutSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
