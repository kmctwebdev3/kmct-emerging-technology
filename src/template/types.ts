import type { Field } from 'payload'
import type React from 'react'
import type { SiteSettingsData } from '@/lib/globals/types'

export interface SectionMeta {
  id: string
  label: string
  description: string
}

export interface TemplateDefinition<T = any> {
  key: string
  label: string

  fields: Field
  defaults: T
  resolve: (overrides?: any) => T
  sections: SectionMeta[]
}

export interface BaseTemplateConfig {
  key: string
  label: string
}
