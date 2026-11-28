import React from 'react'
import { templateRegistry } from '@/template/componentsRegistry'
import type { PageRecord } from '@/lib/pages/types'
import type { SiteSettingsData } from '@/lib/globals/types'

export interface PageRendererProps {
  page: PageRecord
  siteSettings?: SiteSettingsData
  isPreview?: boolean
  children?: React.ReactNode
}

export function PageRenderer({ page, siteSettings, isPreview = false, children }: PageRendererProps) {
  if (!page) {
    return null
  }

  // Handle Developer Template Pages
  if (!page.template) {
    return null
  }

  const Template = templateRegistry[page.template as keyof typeof templateRegistry]

  if (!Template) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center p-8 text-center text-slate-400">
        <p>Template &quot;{String(page.template)}&quot; not found in template registry.</p>
      </div>
    )
  }

  return <Template data={page.data as any} siteSettings={siteSettings}>{children}</Template>
}
