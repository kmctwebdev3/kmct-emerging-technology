import React from 'react'
import { headers as getHeaders } from 'next/headers'
import Link from 'next/link'
import { FiLock, FiArrowRight, FiShield } from 'react-icons/fi'
import { verifyPreviewAuthorization } from '@/lib/auth/preview'
import Logo from '@/admin/components/Logo/Logo'
import LivePreviewComponent from './LivePreviewComponent'

export const dynamic = 'force-dynamic'
export const revalidate = 0

interface PreviewPageProps {
  searchParams: Promise<{
    slug?: string
  }>
}

import { getPublishedContent, getDraftContent } from '@/lib/payload/content'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { templates, type TemplateKey } from '@/template/registry'
import type { PageRecord } from '@/lib/pages/types'
import { parsePathSegments } from '@/lib/routes/namespaces'
import { resolvePageData } from '@/lib/pages/resolvePage'

export default async function PreviewPage({ searchParams }: PreviewPageProps) {
  const headers = await getHeaders()
  const params = await searchParams
  const slug = params.slug || 'home'

  // Server-side Preview Authorization Check
  const { authorized, user } = await verifyPreviewAuthorization(headers)

  if (!authorized || !user) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 font-sans flex flex-col">
        {/* Cognify Tailwind Admin Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Logo />
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
              <span>Authentication Required</span>
            </div>
          </div>
        </header>

        {/* Cognify Tailwind Access Denied Card */}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 max-w-lg w-full text-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-red-500 to-amber-500"></div>

            <div className="inline-flex items-center gap-1.5 text-[0.725rem] font-bold tracking-wider text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-full mb-6">
              <FiShield className="text-sm" />
              <span>SECURITY BOUNDARY</span>
            </div>

            <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 inline-flex items-center justify-center text-2xl mx-auto mb-5">
              <FiLock />
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
              Preview Access Denied
            </h1>
            
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
              You must be authenticated as an <strong className="text-slate-900 dark:text-white">Admin</strong> or <strong className="text-slate-900 dark:text-white">Editor</strong> in Payload CMS to preview unpublished draft content. Unauthenticated preview requests are restricted.
            </p>

            <div className="flex items-center justify-center flex-wrap gap-3">
              <a
                href="/admin/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-sm font-semibold transition-all shadow-md hover:-translate-y-0.5"
              >
                <span>Log in to Payload CMS</span>
                <FiArrowRight />
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-full text-sm font-semibold transition-all"
              >
                <span>Return to Home</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const { urlNamespace, slug: segmentSlug } = parsePathSegments(slug)

  // Fetch draft page data
  let page = await getPageBySlug(slug, { draft: true })
  if (!page && segmentSlug !== slug) {
    page = await getPageBySlug(segmentSlug, { draft: true })
  }

  let rawDoc: any = null

  // 1. If page was found and has an ID, query directly by ID
  if (page?.id) {
    try {
      const result = await getDraftContent({
        collection: 'pages',
        where: {
          id: {
            equals: page.id,
          },
        },
        limit: 1,
        depth: 2,
      })
      if (result.docs && result.docs.length > 0) {
        rawDoc = result.docs[0]
      }
    } catch (_e) {}
  }

  // 2. Query by segmentSlug & urlNamespace
  if (!rawDoc) {
    try {
      const whereClause: any = {
        slug: {
          equals: segmentSlug,
        },
      }
      if (urlNamespace) {
        whereClause.urlNamespace = {
          equals: urlNamespace,
        }
      } else {
        whereClause.or = [
          { urlNamespace: { equals: 'none' } },
          { urlNamespace: { exists: false } },
        ]
      }

      const result = await getDraftContent({
        collection: 'pages',
        where: whereClause,
        limit: 1,
        depth: 2,
      })
      if (result.docs && result.docs.length > 0) {
        rawDoc = result.docs[0]
        if (!page) {
          page = resolvePageData(rawDoc)
        }
      }
    } catch (_e) {}
  }

  // 3. Fallback query for facilities or other pages by template or slug variants
  if (!rawDoc) {
    try {
      const result = await getDraftContent({
        collection: 'pages',
        where: {
          or: [
            { slug: { equals: slug } },
            { template: { equals: segmentSlug } },
            { template: { equals: slug } },
            { slug: { equals: 'facilties' } },
          ],
        },
        limit: 1,
        depth: 2,
      })
      if (result.docs && result.docs.length > 0) {
        rawDoc = result.docs[0]
        if (!page) {
          page = resolvePageData(rawDoc)
        }
      }
    } catch (_e) {}
  }

  // Fallback to template defaults if previewing before initial publish
  if (!page) {
    const defaultKey = Object.keys(templates)[0] as TemplateKey
    const templateKey: TemplateKey = templates[segmentSlug as TemplateKey]
      ? (segmentSlug as TemplateKey)
      : templates[slug as TemplateKey]
        ? (slug as TemplateKey)
        : defaultKey
    const templateDef = templates[templateKey]
    const defaultData = templateDef.resolve(undefined)
    page = {
      id: segmentSlug,
      slug: segmentSlug,
      title: `${templateDef.label} (Draft Preview)`,
      template: templateKey,
      data: defaultData,
    } as PageRecord

    rawDoc = {
      id: segmentSlug,
      slug: segmentSlug,
      urlNamespace: urlNamespace || 'none',
      title: page.title,
      template: templateKey,
      [templateKey]: defaultData,
    }
  }

  // Ensure rawDoc has required fields and doc id for live preview websocket/postMessage merging
  if (!rawDoc && page) {
    const activeTemplate = (page.template || 'facilities') as string
    rawDoc = {
      id: page.id || segmentSlug,
      slug: page.slug || segmentSlug,
      urlNamespace: (page as any).urlNamespace || urlNamespace || 'none',
      title: page.title,
      pageType: page.pageType || 'template',
      template: activeTemplate,
      [activeTemplate]: (page as any).data,
    }
  }

  return (
    <LivePreviewComponent
      initialDoc={rawDoc}
      fallbackPage={page}
      userEmail={user.email}
    />
  )
}
