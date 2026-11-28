import type { Page } from '@/types/payload-types'
import { templateResolvers, type TemplateKey } from '@/template/resolversRegistry'
import type {
  PageRecord,
  PageMeta,
} from './types'

import { resolvePageUrl } from '@/lib/routes/namespaces'

/**
 * Universal Page Record resolver.
 * Handles developer Template pages.
 */
export function resolvePageData(doc: Page | Record<string, any>): PageRecord {
  const docAny = doc as any
  const meta: PageMeta = {
    title: docAny.seo?.basic?.metaTitle || docAny.meta?.title || doc.title,
    description: docAny.seo?.basic?.metaDescription || docAny.meta?.description || undefined,
    image: docAny.seo?.openGraph?.image || docAny.meta?.image,
  }

  // Template Page Resolution
  if (!doc.template) {
    throw new Error(
      `[Template Resolver Error] Page document "${doc.slug || doc.title || doc.id}" has no template assigned.`,
    )
  }

  const templateKey = doc.template as TemplateKey
  const resolveTemplate = templateResolvers[templateKey]

  if (!resolveTemplate) {
    throw new Error(
      `[Template Resolver Error] Unknown or unregistered template: "${String(doc.template)}" on page "${doc.slug}".`,
    )
  }

  const camelKey = templateKey.replace(/-([a-z0-9])/g, (_, g) => g.toUpperCase())
  const overrides =
    (doc as any)[templateKey] ||
    (doc as any)[camelKey] ||
    (doc as any)['peopleTemplate'] ||
    (doc as any)['people']
  const resolvedData = resolveTemplate(overrides)

  const urlNamespace = (doc as any).urlNamespace || null
  const urlPath = resolvePageUrl({ urlNamespace, slug: doc.slug })

  return {
    id: doc.id,
    slug: doc.slug,
    urlNamespace,
    urlPath,
    title: doc.title,
    pageType: 'template',
    template: templateKey,
    data: resolvedData,
    meta,
    seo: docAny.seo,
  } as PageRecord
}
