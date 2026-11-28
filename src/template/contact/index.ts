import type { TemplateDefinition } from '../types'
import { contactFields } from './fields'
import { contactDefaults } from './defaults'
import { resolveContactData } from './resolve'
import { contactSections } from './sections'
import type { ContactPageData } from './types'

export const contactTemplate: TemplateDefinition<ContactPageData> = {
  key: 'contact',
  label: 'Contact Template',
  fields: contactFields,
  defaults: contactDefaults,
  resolve: resolveContactData,
  sections: contactSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
