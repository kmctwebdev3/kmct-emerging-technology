import type { Metadata } from 'next'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { JsonLd } from '@/components/seo/JsonLd'
import { IqacTemplate } from '@/template/iqac/IqacTemplate'
import { resolveIqacData } from '@/template/iqac/resolve'
import type { PageRecord } from '@/lib/pages/types'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('iqac'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace || '',
          seo: (page as any).seo,
        }
      : {
          title: 'Internal Quality Assurance Cell (IQAC) | KMCT College of Engineering',
          slug: 'iqac',
          urlNamespace: '',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function IqacPage() {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('iqac'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace || '',
          seo: (page as any).seo,
        }
      : {
          title: 'Internal Quality Assurance Cell (IQAC) | KMCT College of Engineering',
          slug: 'iqac',
          urlNamespace: '',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  if (page) {
    return (
      <>
        <JsonLd data={resolvedSEO.jsonLd} />
        <PageRenderer page={page} siteSettings={settings} />
      </>
    )
  }

  // Fallback direct render if CMS document has not yet been seeded into the database
  const fallbackData = resolveIqacData()
  const fallbackRecord: PageRecord = {
    id: 'iqac-default',
    title: 'Internal Quality Assurance Cell (IQAC)',
    slug: 'iqac',
    urlNamespace: null,
    urlPath: '/iqac',
    pageType: 'template',
    template: 'iqac',
    data: fallbackData,
    meta: {
      title: 'Internal Quality Assurance Cell (IQAC)',
      description:
        'Driving institutional excellence, quality benchmarks, and continuous academic enrichment at KMCT College of Engineering.',
    },
  }

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />
      <IqacTemplate data={fallbackData} />
    </>
  )
}

