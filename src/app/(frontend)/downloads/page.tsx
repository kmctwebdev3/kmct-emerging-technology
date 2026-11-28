import type { Metadata } from 'next'
import { Suspense } from 'react'
import Container from '@/components/layout/Container'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import {
  DownloadsList,
  DownloadsSkeleton,
  type DownloadItemData,
} from '@/components/sections/downloads'
import { getPayload } from '@/lib/payload/getPayload'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageRenderer } from '@/components/pages/PageRenderer'
import type { DownloadsPageData } from '@/template/downloads/types'

export const dynamic = 'force-dynamic'

interface DownloadsPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
  }>
}

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('downloads'),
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
          title: 'Download Documents | KMCT College of Engineering',
          slug: 'downloads',
          urlNamespace: '',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

function resolveFileUrl(file: any): string {
  if (!file) return '#'
  if (typeof file === 'string') return file
  return file.url || '#'
}

function resolveFileType(file: any): string {
  if (!file || typeof file === 'string') return 'PDF'
  if (file.mimeType) {
    if (file.mimeType.includes('pdf')) return 'PDF'
    if (file.mimeType.includes('word') || file.mimeType.includes('officedocument.wordprocessingml'))
      return 'DOCX'
    if (file.mimeType.includes('excel') || file.mimeType.includes('officedocument.spreadsheetml'))
      return 'XLSX'
    if (file.mimeType.includes('zip') || file.mimeType.includes('rar')) return 'ZIP'
  }
  if (file.filename) {
    const ext = file.filename.split('.').pop()
    if (ext) return ext.toUpperCase()
  }
  return 'PDF'
}

export default async function DownloadsPage({ searchParams }: DownloadsPageProps) {
  const params = await searchParams
  const activeCategorySlug = params.category
  const searchQuery = params.search?.trim() || ''

  const payload = await getPayload()

  // 1. Fetch categories tagged with 'downloads' from CMS
  let categories: any[] = []
  try {
    const categoriesResult = await payload.find({
      collection: 'categories' as any,
      where: {
        contentTypes: { contains: 'downloads' },
      },
      limit: 50,
      sort: 'title',
    })
    categories = categoriesResult.docs || []
  } catch (_e) {
    categories = []
  }

  // 2. Resolve selected category ID
  let activeCategoryId: string | null = null
  if (activeCategorySlug) {
    const matchedCategory = categories.find((cat: any) => cat.slug === activeCategorySlug)
    if (matchedCategory && matchedCategory.id) {
      activeCategoryId = matchedCategory.id
    }
  }

  // 3. Fetch downloads from Payload collection
  let downloads: DownloadItemData[] = []
  try {
    const whereClause: any = {
      _status: { equals: 'published' },
    }

    if (activeCategoryId) {
      whereClause.category = { equals: activeCategoryId }
    }

    if (searchQuery) {
      whereClause.title = { contains: searchQuery }
    }

    const downloadsResult = await payload.find({
      collection: 'downloads' as any,
      where: whereClause,
      sort: 'order',
      limit: 100,
      depth: 2,
    })

    if (downloadsResult.docs && downloadsResult.docs.length > 0) {
      downloads = downloadsResult.docs.map((doc: any) => ({
        id: doc.id,
        title: doc.title,
        fileUrl: resolveFileUrl(doc.file),
        fileName: doc.file?.filename || `${doc.title}.pdf`,
        fileType: resolveFileType(doc.file),
        description: doc.description || undefined,
        publishDate: doc.publishDate || doc.createdAt,
        categoryName: doc.category?.title,
        categorySlug: doc.category?.slug,
        isFeatured: Boolean(doc.isFeatured),
      }))
    }
  } catch (_e) {
    downloads = []
  }

  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('downloads'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const downloadsData = page?.data as DownloadsPageData | undefined
  const eyebrow = downloadsData?.header?.eyebrow?.trim() || undefined
  const headingTitle =
    downloadsData?.header?.title?.trim() ||
    (page?.title && !page.title.toLowerCase().includes('download') ? page.title : 'Download Documents')
  const allLabel = downloadsData?.header?.allLabel?.trim() || 'All Documents'
  const searchPlaceholder = downloadsData?.header?.searchPlaceholder?.trim() || 'Search documents...'

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace || '',
          seo: (page as any).seo,
        }
      : {
          title: 'Download Documents | KMCT College of Engineering',
          slug: 'downloads',
          urlNamespace: '',
        },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Download Documents | KMCT College of Engineering',
    description:
      'Access official AICTE approvals, academic calendars, curriculum regulations, and university circulars.',
    url: `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/downloads`,
  }

  const content = (
    <main className="bg-white min-h-screen pt-12 md:pt-20 pb-24 md:pb-32">
      <Container>
        {/* Header Section */}
        <div className="mb-8 md:mb-10">
          {eyebrow && (
            <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] text-muted uppercase block mb-2.5">
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark tracking-tight">
            {headingTitle}
          </h1>
        </div>

        {/* Category Filter Tabs & Search Bar */}
        <div className="mb-6 md:mb-8">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategorySlug}
            baseUrl="/downloads"
            allLabel={allLabel}
            searchPlaceholder={searchPlaceholder}
            showSearch={true}
          />
        </div>

        {/* Document Row Items */}
        <Suspense key={`${activeCategorySlug || 'all'}-${searchQuery}`} fallback={<DownloadsSkeleton />}>
          <DownloadsList items={downloads} searchQuery={searchQuery} />
        </Suspense>
      </Container>
    </main>
  )

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}
      <JsonLd data={jsonLdData} />

      {page ? (
        <PageRenderer page={page} siteSettings={settings}>
          {content}
        </PageRenderer>
      ) : (
        content
      )}

    </>
  )
}
