import type { Metadata } from 'next'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { JsonLd } from '@/components/seo/JsonLd'
import { BlogSection } from '@/components/sections/blog'
import type { BlogPageData } from '@/template/blog/types'

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('blog'),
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

  const resolvedSEO = resolvePageSEO({
    page: {
      title: page.title,
      slug: page.slug,
      urlNamespace: (page as any).urlNamespace,
      seo: (page as any).seo,
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function BlogListingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; page?: string }>
}) {
  const params = await searchParams
  const activeCategory = params.category
  const searchQuery = params.search?.trim()
  const currentPage = Math.max(1, parseInt(params.page || '1', 10) || 1)

  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('blog'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const blogData = page?.data as BlogPageData | undefined

  const headingTitle =
    blogData?.grid?.title?.trim() ||
    (page?.title && page.title !== 'Blog' && page.title !== 'blog'
      ? page.title
      : 'Latest Insights')

  const eyebrow = blogData?.grid?.eyebrow?.trim() || undefined

  const resolvedSEO = page
    ? resolvePageSEO({
        page: {
          title: page.title,
          slug: page.slug,
          urlNamespace: (page as any).urlNamespace,
          seo: (page as any).seo,
        },
        siteSEO,
        siteSettings: settings,
        isRootPage: false,
      })
    : null

  const content = (
    <BlogSection
      activeCategory={activeCategory}
      searchQuery={searchQuery}
      currentPage={currentPage}
      headingTitle={headingTitle}
      eyebrow={eyebrow}
    />
  )

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}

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

