import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { resolvePageData } from '@/lib/pages/resolvePage'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { JsonLd } from '@/components/seo/JsonLd'

export async function generateMetadata(): Promise<Metadata> {
  const [settings, siteSEO] = await Promise.all([getSiteSettings(), getSiteSEO()])

  if (!settings.rootPage) {
    return buildNextMetadata(
      resolvePageSEO({
        page: null,
        siteSEO,
        siteSettings: settings,
        isRootPage: true,
      }),
    )
  }

  const resolvedSEO = resolvePageSEO({
    page: settings.rootPage,
    siteSEO,
    siteSettings: settings,
    isRootPage: true,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function RootFrontendPage() {
  const [settings, siteSEO] = await Promise.all([getSiteSettings(), getSiteSEO()])

  if (!settings.rootPage) {
    notFound()
  }

  const resolvedPage = resolvePageData(settings.rootPage)

  if (resolvedPage.pageType === 'custom' && (!resolvedPage.blocks || resolvedPage.blocks.length === 0)) {
    notFound()
  }

  const resolvedSEO = resolvePageSEO({
    page: settings.rootPage,
    siteSEO,
    siteSettings: settings,
    isRootPage: true,
  })

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />
      <PageRenderer page={resolvedPage} siteSettings={settings} />
    </>
  )
}

