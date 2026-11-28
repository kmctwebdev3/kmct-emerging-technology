import type { TemplateDefinition } from '../types'
import { principalMessageFields } from './fields'
import { principalMessageDefaults } from './defaults'
import { resolvePrincipalMessageData } from './resolve'
import { principalMessageSections } from './sections'
import type { GroupField } from 'payload'

export const principalMessageTemplate: TemplateDefinition<typeof principalMessageDefaults> = {
  key: 'principal-message',
  label: 'Principal Message Template',
  defaults: principalMessageDefaults,
  resolve: resolvePrincipalMessageData,
  sections: principalMessageSections,
  fields: principalMessageFields,
}

export * from './resolve'
