import type { TemplateDefinition } from '../types'
import { downloadsFields } from './fields'
import { downloadsDefaults } from './defaults'
import { resolveDownloadsData } from './resolve'
import { downloadsSections } from './sections'
import type { DownloadsPageData } from './types'

export const downloadsTemplate: TemplateDefinition<DownloadsPageData> = {
  key: 'downloads',
  label: 'Downloads Template',
  fields: downloadsFields,
  defaults: downloadsDefaults,
  resolve: resolveDownloadsData,
  sections: downloadsSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
export { DownloadsTemplate } from './DownloadsTemplate'
