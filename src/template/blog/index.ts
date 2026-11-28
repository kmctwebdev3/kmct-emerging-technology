import type { TemplateDefinition } from '../types'
import { blogFields } from './fields'
import { blogDefaults } from './defaults'
import { resolveBlogData } from './resolve'
import { blogSections } from './sections'
import type { BlogPageData } from './types'

export const blogTemplate: TemplateDefinition<BlogPageData> = {
  key: 'blog',
  label: 'Blog Template',
  fields: blogFields,
  defaults: blogDefaults,
  resolve: resolveBlogData,
  sections: blogSections,
}

export * from './fields'
export * from './defaults'
export * from './resolve'
export * from './sections'
export * from './types'
