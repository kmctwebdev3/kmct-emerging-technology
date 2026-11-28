import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { JsonLd } from '@/components/seo/JsonLd'

interface DynamicPageProps {
  params: Promise<{
    slug: string[]
  }>
}

function parseSlugParam(slugParam: string[] | string): string {
  if (Array.isArray(slugParam)) {
    return slugParam.map((s) => s.trim()).filter(Boolean).join('/')
  }
  if (typeof slugParam === 'string') {
    return slugParam.trim()
  }
  return ''
}

export async function generateMetadata({ params }: DynamicPageProps): Promise<Metadata> {
  const paramsResolved = await params
  const slug = parseSlugParam(paramsResolved.slug)
  if (!slug) return {}

  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug(slug),
    getSiteSettings(),
    getSiteSEO(),
  ])

  if (!page) {
    return buildNextMetadata(
      resolvePageSEO({
        page: null,
        siteSEO,
        siteSettings: settings,
        isRootPage: false,
      }),
    )
  }

  const isRootPage = Boolean(
    settings.rootPage &&
    (settings.rootPage.id === page.id || settings.rootPage.slug === page.slug),
  )

  const resolvedSEO = resolvePageSEO({
    page: {
      title: page.title,
      slug: page.slug,
      urlNamespace: (page as any).urlNamespace,
      seo: (page as any).seo,
    },
    siteSEO,
    siteSettings: settings,
    isRootPage,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function DynamicPage({ params }: DynamicPageProps) {
  const paramsResolved = await params
  const slug = parseSlugParam(paramsResolved.slug)

  if (!slug) {
    notFound()
  }

  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug(slug),
    getSiteSettings(),
    getSiteSEO(),
  ])

  if (!page) {
    notFound()
  }

  // Public boundary: Custom pages without content blocks trigger 404 on public route
  if (page.pageType === 'custom' && (!page.blocks || page.blocks.length === 0)) {
    notFound()
  }

  const isRootPage = Boolean(
    settings.rootPage &&
    (settings.rootPage.id === page.id || settings.rootPage.slug === page.slug),
  )

  const resolvedSEO = resolvePageSEO({
    page: {
      title: page.title,
      slug: page.slug,
      urlNamespace: (page as any).urlNamespace,
      seo: (page as any).seo,
    },
    siteSEO,
    siteSettings: settings,
    isRootPage,
  })

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />
      <PageRenderer page={page} siteSettings={settings} />
    </>
  )
}
